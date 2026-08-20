import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleProblemLikeApi } from "../api/votesApi/vote.api";

export const useToggleProblemLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleProblemLikeApi,

    onMutate: async (problemId) => {
      await Promise.all([
        queryClient.cancelQueries({
          queryKey: ["problems"],
        }),
        queryClient.cancelQueries({
          queryKey: ["problem", problemId],
        }),
      ]);

      const previousProblems = queryClient.getQueriesData({
        queryKey: ["problems"],
      });

      const previousProblem = queryClient.getQueryData([
        "problem",
        problemId,
      ]);

      // Optimistic update: Explore problems
      queryClient.setQueriesData(
        { queryKey: ["problems"] },
        (oldData) => {
          if (!oldData) {
            return oldData;
          }

          const updateProblem = (problem) => {
            if (
              !problem ||
              String(problem._id) !== String(problemId)
            ) {
              return problem;
            }

            const liked = !problem.liked;

            return {
              ...problem,
              liked,
              likes: Math.max(
                0,
                (problem.likes ?? 0) + (liked ? 1 : -1)
              ),
            };
          };

          if (Array.isArray(oldData)) {
            return oldData.map(updateProblem);
          }

          if (Array.isArray(oldData.data)) {
            return {
              ...oldData,
              data: oldData.data.map(updateProblem),
            };
          }

          return oldData;
        }
      );

      // Optimistic update: Problem details
      queryClient.setQueryData(
        ["problem", problemId],
        (oldData) => {
          if (!oldData) {
            return oldData;
          }

          const updateProblem = (problem) => {
            if (!problem) {
              return problem;
            }

            const liked = !problem.liked;

            return {
              ...problem,
              liked,
              likes: Math.max(
                0,
                (problem.likes ?? 0) + (liked ? 1 : -1)
              ),
            };
          };

          if (oldData.data) {
            return {
              ...oldData,
              data: updateProblem(oldData.data),
            };
          }

          return updateProblem(oldData);
        }
      );

      return {
        previousProblems,
        previousProblem,
      };
    },

    // API failed → rollback
    onError: (_error, problemId, context) => {
      if (!context) {
        return;
      }

      context.previousProblems.forEach(
        ([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        }
      );

      queryClient.setQueryData(
        ["problem", problemId],
        context.previousProblem
      );
    },

    // Backend remains source of truth
    onSettled: (_data, _error, problemId) => {
      queryClient.invalidateQueries({
        queryKey: ["problems"],
        refetchType: "active",
      });

      queryClient.invalidateQueries({
        queryKey: ["problem", problemId],
        refetchType: "active",
      });
    },
  });
};
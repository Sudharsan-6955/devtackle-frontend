import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  toggleProblemLikeApi,
  toggleSolutionUpvoteApi,
  createSolutionApi,
  acceptSolutionApi,
  deleteSolutionApi,
} from "../../../api/problemsApi/problem.api";

export const useProblemActions = (problemId) => {
  const queryClient = useQueryClient();

  const likeProblem = useMutation({
    mutationFn: () => toggleProblemLikeApi(problemId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["problem", problemId],
      });

      queryClient.invalidateQueries({
        queryKey: ["problems"],
      });
    },
  });

  const upvoteSolution = useMutation({
    mutationFn: (solutionId) =>
      toggleSolutionUpvoteApi(solutionId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["solutions", problemId],
      });

      queryClient.invalidateQueries({
        queryKey: ["problem", problemId],
      });
    },
  });

  const createSolution = useMutation({
    mutationFn: ({ content }) =>
      createSolutionApi({
        problemId,
        content,
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["solutions", problemId],
      });

      queryClient.invalidateQueries({
        queryKey: ["problem", problemId],
      });
    },
  });

  const acceptSolution = useMutation({
    mutationFn: (solutionId) =>
      acceptSolutionApi(solutionId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["problem", problemId],
      });

      queryClient.invalidateQueries({
        queryKey: ["solutions", problemId],
      });

      queryClient.invalidateQueries({
        queryKey: ["problems"],
      });
    },
  });

  const deleteSolution = useMutation({
    mutationFn: (solutionId) =>
      deleteSolutionApi(solutionId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["problem", problemId],
      });

      queryClient.invalidateQueries({
        queryKey: ["solutions", problemId],
      });

      // ADD THIS
      queryClient.invalidateQueries({
        queryKey: ["problems"],
      });
    },
  });

  return {
    likeProblem,
    upvoteSolution,
    createSolution,
    acceptSolution,
    deleteSolution,
  };
};
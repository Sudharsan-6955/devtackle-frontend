import { useMutation, useQueryClient } from "@tanstack/react-query";

import { toggleProblemLikeApi } from "../api/problemsApi/problem.api";

export const useToggleProblemLike = () => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationFn: toggleProblemLikeApi,

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["problems"],
      });

      queryClient.invalidateQueries({
        queryKey: ["problem"],
      });

    },

  });

};
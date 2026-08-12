import { useMutation, useQueryClient } from "@tanstack/react-query";

import { toggleProblemLikeApi } from "../api/votesApi/vote.api";

export const useToggleProblemLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleProblemLikeApi,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["problems"],
      });
    },
  });
};
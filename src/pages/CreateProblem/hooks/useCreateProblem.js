import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProblemApi } from "../../../api/problemsApi/problem.api";

export const useCreateProblem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProblemApi,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["problems"],
      });
    },
  });
};
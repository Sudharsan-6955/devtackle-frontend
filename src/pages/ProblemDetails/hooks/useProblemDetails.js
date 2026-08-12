import { useQuery } from "@tanstack/react-query";
import {
  getProblemApi,
  getSolutionsApi,
} from "../../../api/problemsApi/problem.api";

export const useProblemDetails = (problemId) => {
  const problemQuery = useQuery({
    queryKey: ["problem", problemId],
    queryFn: () => getProblemApi(problemId),
    enabled: !!problemId,
  });

  const solutionsQuery = useQuery({
    queryKey: ["solutions", problemId],
    queryFn: () => getSolutionsApi(problemId),
    enabled: !!problemId,
  });

  return {
    problem: problemQuery.data?.data,
    solutions: solutionsQuery.data?.data || [],

    isLoading:
      problemQuery.isLoading ||
      solutionsQuery.isLoading,

    isError:
      problemQuery.isError ||
      solutionsQuery.isError,

    refetchProblem: problemQuery.refetch,
    refetchSolutions: solutionsQuery.refetch,
  };
};
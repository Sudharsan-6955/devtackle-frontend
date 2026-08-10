import { useQuery } from "@tanstack/react-query";
import { getProblemsApi } from "../api/problemsApi/problem.api";

export const useProblems = ({
  page = 1,
  limit = 6,
  search = "",
  category = "",
  status = "",
  sort = "",
  enabled = true,
}) => {
  return useQuery({
    queryKey: [
      "problems",
      page,
      limit,
      search,
      category,
      status,
      sort,
    ],

    queryFn: () =>
      getProblemsApi({
        page,
        limit,
        search,
        category,
        status,
        sort,
      }),

    enabled,

    placeholderData: (previousData) => previousData,
  });
};
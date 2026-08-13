import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBookmarkApi, removeBookmarkApi } from "../../../api/bookmarksApi/bookmark.api";

export const useBookmark = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({ problemId, bookmarked }) => {
            console.log("BOOKMARK MUTATION:", {
                problemId,
                bookmarked,
                action: bookmarked ? "REMOVE" : "CREATE",
            });

            return bookmarked
                ? removeBookmarkApi(problemId)
                : createBookmarkApi(problemId);
        },

        onMutate: async ({ problemId, bookmarked }) => {
            /*
             * Cancel ongoing requests so they don't overwrite
             * our optimistic update.
             */
            await Promise.all([
                queryClient.cancelQueries({
                    queryKey: ["problems"],
                }),
                queryClient.cancelQueries({
                    queryKey: ["problem", problemId],
                }),
                queryClient.cancelQueries({
                    queryKey: ["bookmarks"],
                }),
            ]);

            // Store previous cache values for rollback.
            const previousProblems = queryClient.getQueriesData({
                queryKey: ["problems"],
            });

            const previousProblem = queryClient.getQueryData([
                "problem",
                problemId,
            ]);

            const previousBookmarks = queryClient.getQueryData([
                "bookmarks",
            ]);

            /*
             * --------------------------------------------------
             * 1. UPDATE PROBLEMS CACHE
             * --------------------------------------------------
             */

            queryClient.setQueriesData(
                { queryKey: ["problems"] },
                (oldData) => {
                    if (!oldData) {
                        return oldData;
                    }

                    const updateProblem = (problem) => {
                        if (!problem) {
                            return problem;
                        }

                        if (String(problem._id) !== String(problemId)) {
                            return problem;
                        }

                        return {
                            ...problem,
                            bookmarked: !bookmarked,
                        };
                    };

                    // API/cache contains direct array
                    if (Array.isArray(oldData)) {
                        return oldData.map(updateProblem);
                    }

                    // API/cache contains { data: [...] }
                    if (Array.isArray(oldData.data)) {
                        return {
                            ...oldData,
                            data: oldData.data.map(updateProblem),
                        };
                    }

                    return oldData;
                }
            );

            /*
             * --------------------------------------------------
             * 2. UPDATE PROBLEM DETAILS CACHE
             * --------------------------------------------------
             */

            queryClient.setQueryData(
                ["problem", problemId],
                (oldData) => {
                    if (!oldData) {
                        return oldData;
                    }

                    // API response:
                    // { success, message, data: problem }
                    if (oldData.data) {
                        return {
                            ...oldData,
                            data: {
                                ...oldData.data,
                                bookmarked: !bookmarked,
                            },
                        };
                    }

                    // Direct problem object fallback
                    return {
                        ...oldData,
                        bookmarked: !bookmarked,
                    };
                }
            );

            /*
             * --------------------------------------------------
             * 3. UPDATE BOOKMARKS CACHE
             * --------------------------------------------------
             */

            queryClient.setQueryData(
                ["bookmarks"],
                (oldData) => {
                    if (!oldData) {
                        return oldData;
                    }

                    /*
                     * API response shape:
                     *
                     * {
                     *   success: true,
                     *   message: "...",
                     *   data: [...]
                     * }
                     */
                    if (Array.isArray(oldData.data)) {
                        const currentBookmarks = oldData.data;

                        // Removing bookmark
                        if (bookmarked) {
                            return {
                                ...oldData,
                                data: currentBookmarks.filter(
                                    (bookmark) =>
                                        String(bookmark.problem?._id) !==
                                        String(problemId)
                                ),
                            };
                        }

                        // Adding bookmark
                        const alreadyExists = currentBookmarks.some(
                            (bookmark) =>
                                String(bookmark.problem?._id) ===
                                String(problemId)
                        );

                        if (alreadyExists) {
                            return oldData;
                        }

                        const problemFromCache = queryClient.getQueryData([
                            "problem",
                            problemId,
                        ]);

                        const problem =
                            problemFromCache?.data ||
                            problemFromCache;

                        if (!problem) {
                            return oldData;
                        }

                        return {
                            ...oldData,
                            data: [
                                {
                                    _id: `optimistic-${problemId}`,
                                    problem,
                                    createdAt: new Date().toISOString(),
                                    updatedAt: new Date().toISOString(),
                                },
                                ...currentBookmarks,
                            ],
                        };
                    }

                    // Direct array fallback
                    if (Array.isArray(oldData)) {
                        if (bookmarked) {
                            return oldData.filter(
                                (bookmark) =>
                                    String(bookmark.problem?._id) !==
                                    String(problemId)
                            );
                        }

                        const alreadyExists = oldData.some(
                            (bookmark) =>
                                String(bookmark.problem?._id) ===
                                String(problemId)
                        );

                        if (alreadyExists) {
                            return oldData;
                        }

                        const problemFromCache = queryClient.getQueryData([
                            "problem",
                            problemId,
                        ]);

                        const problem =
                            problemFromCache?.data ||
                            problemFromCache;

                        if (!problem) {
                            return oldData;
                        }

                        return [
                            {
                                _id: `optimistic-${problemId}`,
                                problem,
                                createdAt: new Date().toISOString(),
                                updatedAt: new Date().toISOString(),
                            },
                            ...oldData,
                        ];
                    }

                    return oldData;
                }
            );

            return {
                previousProblems,
                previousProblem,
                previousBookmarks,
            };
        },

        /*
         * --------------------------------------------------
         * ROLLBACK IF API FAILS
         * --------------------------------------------------
         */

        onError: (_error, _variables, context) => {
            if (!context) {
                return;
            }

            // Restore all problem list caches
            context.previousProblems.forEach(
                ([queryKey, data]) => {
                    queryClient.setQueryData(queryKey, data);
                }
            );

            // Restore problem details
            queryClient.setQueryData(
                ["problem", _variables.problemId],
                context.previousProblem
            );

            // Restore bookmarks
            queryClient.setQueryData(
                ["bookmarks"],
                context.previousBookmarks
            );
        },

        /*
         * --------------------------------------------------
         * AFTER SUCCESS
         * --------------------------------------------------
         */

        onSettled: (_data, _error, variables) => {
            /*
             * Refetch in background to make sure optimistic
             * state exactly matches backend.
             */
            queryClient.invalidateQueries({
                queryKey: ["problems"],
            });

            queryClient.invalidateQueries({
                queryKey: ["problem", variables.problemId],
            });

            queryClient.invalidateQueries({
                queryKey: ["bookmarks"],
            });
        },
    });

    return {
        toggleBookmark: mutation.mutate,
        toggleBookmarkAsync: mutation.mutateAsync,
        isBookmarking: mutation.isPending,
    };
};
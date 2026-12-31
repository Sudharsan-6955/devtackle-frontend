import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Bookmark, Clock3, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { useAuth } from "../../context/useAuth";
import { getBookmarksApi } from "../../api/bookmarksApi/bookmark.api";
import { useBookmark } from "./hooks/useBookmark";

const Bookmarks = () => {
  const { user } = useAuth();

  const {
    toggleBookmark,
    isBookmarking,
  } = useBookmark();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["bookmarks"],
    queryFn: getBookmarksApi,
    enabled: !!user,
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-stone-700 dark:text-slate-300 sm:px-6 lg:px-8">
        <p className="text-lg font-medium">
          You need to be logged in to see bookmarks.
        </p>

        <p className="mt-4 text-sm">
          Please{" "}
          <Link
            to="/login"
            className="font-bold text-amber-800 dark:text-amber-400 hover:text-amber-900 dark:hover:text-amber-300"
          >
            sign in
          </Link>{" "}
          to view and manage your saved problems.
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] transition-colors duration-300">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <p className="font-medium text-rose-700 dark:text-rose-400">
            {error?.response?.data?.message ||
              "Failed to load bookmarks."}
          </p>
        </div>
      </main>
    );
  }

  const bookmarks = data?.data || [];
  const isListLoading = isLoading && !data;

  return (
    <main className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] text-stone-900 dark:text-slate-100 transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-950 dark:text-white">
            Your Bookmarks
          </h1>

          <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">
            Saved problems you bookmarked will appear here.
          </p>
        </div>

        {isListLoading ? (
          <div className="mt-8 grid gap-5 animate-pulse">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-44 rounded-3xl border border-stone-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-[#0f1420]/60"
              />
            ))}
          </div>
        ) : bookmarks.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-stone-300 dark:border-slate-800 bg-white dark:bg-[#0f1420] p-12 text-center">
            <Bookmark
              size={42}
              className="mx-auto text-stone-300 dark:text-slate-600"
            />

            <h2 className="mt-4 text-lg font-bold text-stone-900 dark:text-white">
              No bookmarks yet
            </h2>

            <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">
              Problems you save will appear here.
            </p>

            <Link
              to="/explore"
              className="mt-6 inline-flex rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3 text-sm font-bold text-stone-950 shadow-md shadow-amber-500/25 transition hover:scale-105"
            >
              Explore Problems
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5">
            {bookmarks.map((bookmark) => {
              const problem = bookmark.problem;

              if (!problem) {
                return null;
              }

              return (
                <article
                  key={bookmark._id}
                  className="rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-5 shadow-sm transition hover:border-amber-500/40 dark:hover:border-amber-500/30 sm:p-6"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <Link
                      to={`/problems/${problem._id}`}
                      className="min-w-0 text-left"
                    >
                      <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                        <Clock3 size={14} />

                        {problem.createdAt
                          ? formatDistanceToNow(
                            new Date(problem.createdAt),
                            {
                              addSuffix: true,
                            }
                          )
                          : "Recently"}
                      </div>

                      <h2 className="mt-3 text-lg font-bold text-stone-900 dark:text-white transition hover:text-amber-500 dark:hover:text-amber-400 sm:text-xl">
                        {problem.title}
                      </h2>

                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-500 dark:text-slate-400">
                        {problem.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {problem.category && (
                          <span className="rounded-full bg-amber-500/10 border border-amber-500/20 px-3 py-1 text-xs font-semibold capitalize text-amber-800 dark:text-amber-400">
                            {problem.category}
                          </span>
                        )}

                        {(problem.tags || [])
                          .slice(0, 5)
                          .map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-stone-100/90 dark:bg-slate-800/80 px-3 py-1 text-xs text-stone-600 dark:text-slate-300"
                            >
                              #{tag}
                            </span>
                          ))}
                      </div>
                    </Link>

                    <button
                      type="button"
                      disabled={isBookmarking}
                      onClick={() =>
                        toggleBookmark({
                          problemId: problem._id,
                          bookmarked: true,
                        })
                      }
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-stone-100 dark:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-stone-700 dark:text-slate-300 transition hover:bg-rose-500/10 hover:text-rose-500 cursor-pointer active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Trash2 size={16} />

                      Remove
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default Bookmarks;
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { Bookmark, Clock3, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { useAuth } from "../../context/AuthContext";
import { getBookmarksApi } from "../../api/bookmarksApi/bookmark.api";
import { useBookmark } from "./hooks/useBookmark";

const Bookmarks = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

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
  });

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-slate-700 sm:px-6 lg:px-8">
        <p className="text-lg font-medium">
          You need to be logged in to see bookmarks.
        </p>

        <p className="mt-4 text-sm">
          Please{" "}
          <Link
            to="/login"
            className="font-medium text-indigo-600"
          >
            sign in
          </Link>{" "}
          to view and manage your saved problems.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 w-48 rounded bg-slate-200" />

            <div className="mt-3 h-4 w-72 rounded bg-slate-200" />

            <div className="mt-8 grid gap-5">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-48 rounded-3xl bg-white"
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <p className="font-medium text-rose-600">
            {error?.response?.data?.message ||
              "Failed to load bookmarks."}
          </p>
        </div>
      </main>
    );
  }

  const bookmarks = data?.data || [];

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Your Bookmarks
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Saved problems you bookmarked will appear here.
          </p>
        </div>

        {bookmarks.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Bookmark
              size={42}
              className="mx-auto text-slate-300"
            />

            <h2 className="mt-4 text-lg font-bold text-slate-900">
              No bookmarks yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Problems you save will appear here.
            </p>

            <Link
              to="/explore"
              className="mt-6 inline-flex rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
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
                  className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg sm:p-6"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          `/problems/${problem._id}`
                        )
                      }
                      className="min-w-0 text-left"
                    >
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Clock3 size={14} />

                        {problem.createdAt
                          ? formatDistanceToNow(
                              new Date(
                                problem.createdAt
                              ),
                              {
                                addSuffix: true,
                              }
                            )
                          : "Recently"}
                      </div>

                      <h2 className="mt-3 text-lg font-bold text-slate-900 transition hover:text-indigo-600 sm:text-xl">
                        {problem.title}
                      </h2>

                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
                        {problem.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {problem.category && (
                          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
                            {problem.category}
                          </span>
                        )}

                        {(problem.tags || [])
                          .slice(0, 5)
                          .map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                            >
                              #{tag}
                            </span>
                          ))}
                      </div>
                    </button>

                    <button
                      type="button"
                      disabled={isBookmarking}
                      onClick={() =>
                        toggleBookmark({
                          problemId: problem._id,
                          bookmarked: true,
                        })
                      }
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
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
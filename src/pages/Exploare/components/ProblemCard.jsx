import { useNavigate } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import {
  Bookmark,
  CheckCircle2,
  Clock3,
  Heart,
  MessageSquare,
} from "lucide-react";

import { useBookmark } from "../../Bookmarks/hooks/useBookmark";
import { useAuth } from "../../../context/useAuth";
import { useToggleProblemLike } from "../../../hooks/useToggleProblemLike";

const categoryStyles = {
  technology: "bg-blue-100 text-blue-700",
  education: "bg-purple-100 text-purple-700",
  health: "bg-green-100 text-green-700",
  career: "bg-orange-100 text-orange-700",
  environment: "bg-emerald-100 text-emerald-700",
  social: "bg-pink-100 text-pink-700",
  other: "bg-slate-100 text-slate-700",
};

function BookmarkButton({
  problemId,
  bookmarked = false,
}) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const {
    toggleBookmark,
    isBookmarking,
  } = useBookmark();

  const handleToggle = (e) => {
    e.stopPropagation();

    if (!user) {
      navigate("/login");
      return;
    }

    toggleBookmark({
      problemId,
      bookmarked,
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={isBookmarking}
      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition duration-200 hover:scale-105 hover:text-indigo-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
      aria-label={
        bookmarked
          ? "Remove bookmark"
          : "Bookmark problem"
      }
    >
      <Bookmark
        size={20}
        className={
          bookmarked
            ? "fill-indigo-600 text-indigo-600"
            : "text-slate-500"
        }
      />
    </button>
  );
}

const ProblemCard = ({ problem }) => {
  const navigate = useNavigate();
  const { mutate } = useToggleProblemLike();

  const isSolved = problem.status === "solved";

  const categoryClass =
    categoryStyles[problem.category] ||
    "bg-slate-100 text-slate-700";

  const handleLike = (e) => {
    e.stopPropagation();
    mutate(problem._id);
  };

  const handleViewProblem = () => {
    navigate(`/problems/${problem._id}`);
  };

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl">
      <div className="p-4 sm:p-6">
        {/* Top section */}
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          {/* Author */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  {problem.author?.name || "Unknown User"}
                </h3>

                <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-500 sm:text-xs">
                  <Clock3 size={13} />

                  {formatDistanceToNow(
                    new Date(problem.createdAt),
                    {
                      addSuffix: true,
                    }
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Status + Bookmark */}
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            {isSolved ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-2 text-xs font-semibold text-emerald-700 sm:px-4">
                <CheckCircle2 size={14} />
                Solved
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-3 py-2 text-xs font-semibold text-yellow-700 sm:px-4">
                <Clock3 size={14} />
                Open
              </span>
            )}

            <BookmarkButton
              problemId={problem._id}
              bookmarked={problem.bookmarked}
            />
          </div>
        </div>

        {/* Title */}
        <h2 className="mt-5 text-lg font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-indigo-600 sm:mt-6 sm:text-xl lg:text-2xl">
          {problem.title}
        </h2>

        {/* Description */}
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
          {problem.description}
        </p>

        {/* Category + Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryClass}`}
          >
            {problem.category.charAt(0).toUpperCase() +
              problem.category.slice(1)}
          </span>

          {problem.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 transition-colors duration-200 hover:bg-indigo-100 hover:text-indigo-600"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="my-4 border-t border-slate-100" />

        {/* Footer */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Statistics */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 lg:gap-5">
            {/* Like */}
            <button
              type="button"
              onClick={handleLike}
              className="flex flex-1 items-center cursor-pointer active:scale-[0.97] justify-center gap-2 rounded-xl bg-slate-50 px-3 py-2 transition-colors duration-200 hover:bg-indigo-50 hover:text-indigo-600 sm:flex-initial"
            >
              <Heart
                size={16}
                className={
                  problem.liked
                    ? "fill-indigo-600 text-indigo-600"
                    : "text-indigo-600"
                }
              />

              <span className="text-sm font-semibold text-slate-700">
                {problem.likes ?? 0}
              </span>
            </button>

            {/* Solutions */}
            <button
              type="button"
              onClick={handleViewProblem}
              className="flex flex-1 items-center cursor-pointer justify-center gap-2 rounded-xl active:scale-[0.97] bg-slate-50 px-3 py-2 transition-colors duration-200 hover:bg-indigo-50 hover:text-indigo-600 sm:flex-initial"
            >
              <MessageSquare
                size={16} 
                className="text-slate-500 "
              />

              <span className="text-sm font-semibold text-slate-700">
                {problem.solutionCount}
              </span>
            </button>
          </div>

          {/* View Button */}
          <button
            type="button"
            onClick={handleViewProblem}
            className="w-full cursor-pointer rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition duration-200 hover:bg-indigo-700 hover:shadow-xl active:scale-[0.98] sm:w-auto sm:px-5 sm:py-2.5"
          >
            solution →
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProblemCard;
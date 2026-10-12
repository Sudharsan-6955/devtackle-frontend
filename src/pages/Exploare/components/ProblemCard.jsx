import { useNavigate, useLocation } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import toast from "react-hot-toast";
import {
  Bookmark,
  CheckCircle2,
  Clock3,
  Heart,
  Loader2,
  MessageSquare,
} from "lucide-react";

import { useBookmark } from "../../Bookmarks/hooks/useBookmark";
import { useAuth } from "../../../context/useAuth";
import { useToggleProblemLike } from "../../../hooks/useToggleProblemLike";

const categoryStyles = {
  technology: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20",
  education: "bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-500/20",
  health: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20",
  career: "bg-orange-500/10 text-orange-700 dark:text-orange-400 border border-orange-500/20",
  environment: "bg-teal-500/10 text-teal-700 dark:text-teal-400 border border-teal-500/20",
  social: "bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20",
  other: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700",
};

function BookmarkButton({
  problemId,
  bookmarked = false,
}) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    toggleBookmark,
    isBookmarking,
  } = useBookmark();

  const handleToggle = (e) => {
    e.stopPropagation();

    if (!user) {
      toast.error("Please sign in to bookmark this problem");
      navigate("/login", { state: { from: location } });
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
      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition duration-200 hover:scale-105 hover:bg-amber-500/10 hover:text-amber-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
      aria-label={
        bookmarked
          ? "Remove bookmark"
          : "Bookmark problem"
      }
    >
      <Bookmark
        size={19}
        className={
          bookmarked
            ? "fill-amber-500 text-amber-500"
            : "text-slate-400 hover:text-amber-500"
        }
      />
    </button>
  );
}

const ProblemCard = ({ problem }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { mutate, isPending, variables } = useToggleProblemLike();
  const isLikingThis = isPending && String(variables) === String(problem._id);

  const isSolved = problem.status === "solved";

  const categoryClass =
    categoryStyles[problem.category] ||
    "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700";

  const handleLike = (e) => {
    e.stopPropagation();

    if (!user) {
      toast.error("Please sign in to like this problem");
      navigate("/login", { state: { from: location } });
      return;
    }

    if (isLikingThis) return;

    mutate(problem._id);
  };

  const handleViewProblem = () => {
    navigate(`/problems/${problem._id}`);
  };

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 dark:hover:border-amber-500/30 hover:shadow-[0_20px_45px_-12px_rgba(245,158,11,0.12)]">
      <div className="p-5 sm:p-6">
        {/* Top section */}
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          {/* Author */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-600 dark:text-amber-400">
                {problem.author?.avatar?.url ? (
                  <img
                    src={problem.author.avatar.url}
                    alt={problem.author?.username || "Author"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span>
                    {(problem.author?.username || "u").charAt(0).toUpperCase()}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-base font-bold text-stone-900 dark:text-white sm:text-lg">
                  {problem.author?.username || "developer"}
                </h3>

                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-stone-400 dark:text-slate-500 sm:text-xs">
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
          <div className="flex flex-wrap items-center gap-2 md:justify-end">
            {isSolved ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 sm:px-3.5">
                <CheckCircle2 size={13} className="text-emerald-500" />
                Solved
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 sm:px-3.5">
                <Clock3 size={13} className="text-amber-500" />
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
        <h2
          onClick={handleViewProblem}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleViewProblem();
            }
          }}
          className="mt-4 text-lg font-bold leading-snug text-stone-900 dark:text-white transition-colors duration-200 hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer sm:mt-5 sm:text-xl lg:text-2xl"
        >
          {problem.title}
        </h2>

        {/* Description */}
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-500 dark:text-slate-400 sm:text-base">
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
              className="rounded-full bg-stone-100/90 dark:bg-slate-800/80 px-3 py-1 text-xs font-medium text-stone-600 dark:text-slate-300 transition-colors duration-200 hover:bg-amber-500/10 hover:text-amber-500 dark:hover:text-amber-400"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="my-4 border-t border-stone-100 dark:border-slate-800/80" />

        {/* Footer */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Statistics */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {/* Like */}
            <button
              type="button"
              onClick={handleLike}
              disabled={isLikingThis}
              className={`group/like flex flex-1 items-center justify-center gap-2 rounded-xl bg-stone-50 dark:bg-slate-900/90 border border-stone-200/60 dark:border-slate-800 px-3.5 py-2 transition-all duration-200 hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-500 sm:flex-initial ${
                isLikingThis ? "cursor-wait opacity-75" : "cursor-pointer active:scale-[0.97]"
              }`}
            >
              {isLikingThis ? (
                <Loader2 size={16} className="animate-spin text-rose-500" />
              ) : (
                <Heart
                  size={16}
                  className={
                    problem.liked
                      ? "fill-rose-500 text-rose-500"
                      : "text-slate-400 group-hover/like:text-rose-500"
                  }
                />
              )}

              <span className={`text-sm font-semibold ${problem.liked ? "text-rose-500" : "text-stone-700 dark:text-slate-300"}`}>
                {problem.likes ?? 0}
              </span>
            </button>

            {/* Solutions */}
            <button
              type="button"
              onClick={handleViewProblem}
              className="flex flex-1 items-center cursor-pointer justify-center gap-2 rounded-xl active:scale-[0.97] bg-stone-50 dark:bg-slate-900/90 border border-stone-200/60 dark:border-slate-800 px-3.5 py-2 transition-colors duration-200 hover:bg-amber-500/10 hover:border-amber-500/30 hover:text-amber-500 sm:flex-initial"
            >
              <MessageSquare
                size={16} 
                className="text-slate-400 group-hover:text-amber-500"
              />

              <span className="text-sm font-semibold text-stone-700 dark:text-slate-300">
                {problem.solutionCount}
              </span>
            </button>
          </div>

          {/* View Button */}
          <button
            type="button"
            onClick={handleViewProblem}
            className="w-full cursor-pointer rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-5 py-2.5 text-sm font-bold text-stone-950 shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
          >
            View Solutions →
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProblemCard;
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Code2,
  Briefcase,
  GraduationCap,
  Heart,
  MessageSquare,
  ArrowUp,
  CheckCircle2,
  Plus,
  Pencil,
  Bookmark,
  LogOut,
  ExternalLink,
  Flame,
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/useAuth";
import { useProfile } from "./hooks/useProfile";

const TABS = ["Problems", "Solutions", "Bookmarks", "Activity"];

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "U";

const formatTimeAgo = (date) => {
  if (!date) return "";

  const now = Date.now();
  const created = new Date(date).getTime();
  const seconds = Math.floor((now - created) / 1000);

  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 7) {
    return `${days}d ago`;
  }

  const weeks = Math.floor(days / 7);

  if (weeks < 5) {
    return `${weeks}w ago`;
  }

  return new Date(date).toLocaleDateString();
};

const getOptimizedCloudinaryUrl = (
  url,
  width = 84,
  height = 84
) => {
  if (!url || !url.includes("res.cloudinary.com")) {
    return url;
  }

  return url.replace(
    "/upload/",
    `/upload/f_auto,q_auto,w_${width},h_${height},c_fill/`
  );
};

const getCategoryClasses = (category) => {
  switch (category) {
    case "Frontend":
      return "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20";

    case "Backend":
      return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20";

    case "Database":
      return "bg-orange-500/10 text-orange-700 dark:text-orange-400 border border-orange-500/20";

    case "DevOps":
      return "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20";

    case "Mobile":
      return "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20";

    case "Security":
      return "bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20";

    default:
      return "bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-300";
  }
};

const getStatusClasses = (status) =>
  status === "solved"
    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20"
    : "bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-400";

const getActivityIcon = (type) => {
  switch (type) {
    case "problem_created":
    case "created_problem":
      return {
        icon: Plus,
        classes: "bg-amber-500/10 text-amber-500",
      };

    case "solution_added":
    case "submitted_solution":
      return {
        icon: MessageSquare,
        classes: "bg-orange-500/10 text-orange-500",
      };

    case "solution_accepted":
    case "accepted_solution":
      return {
        icon: CheckCircle2,
        classes: "bg-emerald-500/10 text-emerald-500",
      };

    case "problem_liked":
    case "liked_problem":
      return {
        icon: Heart,
        classes: "bg-rose-500/10 text-rose-500",
      };

    case "solution_upvoted":
    case "upvoted_solution":
      return {
        icon: ArrowUp,
        classes: "bg-amber-500/10 text-amber-500",
      };

    case "bookmark_added":
    case "bookmarked_problem":
      return {
        icon: Bookmark,
        classes: "bg-amber-500/10 text-amber-500",
      };

    default:
      return {
        icon: Plus,
        classes: "bg-stone-100 dark:bg-slate-800 text-stone-500 dark:text-slate-400",
      };
  }
};

const getActivityLabel = (type) => {
  switch (type) {
    case "problem_created":
    case "created_problem":
      return "Problem Created";

    case "solution_added":
    case "submitted_solution":
    case "solution_submitted":
      return "Solution Added";

    case "solution_accepted":
    case "accepted_solution":
      return "Solution Accepted";

    case "problem_liked":
    case "liked_problem":
      return "Liked Problem";

    case "solution_upvoted":
    case "upvoted_solution":
      return "Upvoted Solution";

    case "bookmark_added":
    case "bookmarked_problem":
      return "Bookmarked Problem";

    default:
      return "Activity";
  }
};

// ========================================
// LOADING CARD
// ========================================

function LoadingCard() {
  return (
    <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-5 shadow-sm">
      <div className="animate-pulse space-y-3">
        <div className="h-4 w-32 rounded bg-stone-200 dark:bg-slate-800" />
        <div className="h-4 w-3/4 rounded bg-stone-200 dark:bg-slate-800" />
        <div className="h-3 w-24 rounded bg-stone-100 dark:bg-slate-800/60" />
      </div>
    </div>
  );
}

// ========================================
// EMPTY STATE
// ========================================

function EmptyState({ title, description }) {
  return (
    <div className="rounded-2xl border border-dashed border-stone-300 dark:border-slate-800 bg-white/95 dark:bg-[#0f1420]/95 p-10 text-center">
      <p className="text-sm font-semibold text-stone-900 dark:text-white">
        {title}
      </p>

      <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}

// ========================================
// PROBLEM CARD
// ========================================

function ProblemCard({ problem, index }) {
  const problemId = problem?._id || problem?.id;

  const isFirstCard = index === 0;

  return (
    <motion.div
      initial={
        isFirstCard
          ? false
          : {
            opacity: 0,
            y: 14,
          }
      }
      whileInView={
        isFirstCard
          ? undefined
          : {
            opacity: 1,
            y: 0,
          }
      }
      viewport={
        isFirstCard
          ? undefined
          : {
            once: true,
          }
      }
      transition={
        isFirstCard
          ? undefined
          : {
            duration: 0.35,
            delay: Math.min(index * 0.05, 0.2),
          }
      }
      whileHover={{ y: -2 }}
      className="rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-4 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="mb-2 flex items-center gap-2">
        {problem.category && (
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${getCategoryClasses(
              problem.category
            )}`}
          >
            {problem.category}
          </span>
        )}

        {problem.status && (
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${getStatusClasses(
              problem.status
            )}`}
          >
            {problem.status}
          </span>
        )}
      </div>

      {problemId ? (
        <Link
          to={`/problems/${problemId}`}
          className="text-sm font-semibold text-amber-600 dark:text-amber-400 hover:underline"
        >
          {problem.title}
        </Link>
      ) : (
        <p className="text-sm font-semibold text-stone-900 dark:text-white">
          {problem.title}
        </p>
      )}

      <div className="mt-2 flex items-center justify-between">
        <p className="text-xs text-stone-400 dark:text-slate-500">
          {formatTimeAgo(problem.createdAt)}
        </p>

        <div className="flex items-center gap-3 text-xs text-stone-400 dark:text-slate-500">
          <span className="flex items-center gap-1">
            <Heart size={12} className="text-rose-500" />
            {problem.likes ?? problem.voteCount ?? 0}
          </span>

          <span className="flex items-center gap-1">
            <MessageSquare size={12} className="text-amber-500" />
            {problem.solutionCount ?? problem.comments ?? 0}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ========================================
// SOLUTION CARD
// ========================================

function SolutionCard({ solution, index }) {
  const problemId =
    solution?.problem?._id ||
    solution?.problem?.id ||
    solution?.problem;

  const isFirstCard = index === 0;

  return (
    <motion.div
      initial={
        isFirstCard
          ? false
          : {
            opacity: 0,
            y: 14,
          }
      }
      whileInView={
        isFirstCard
          ? undefined
          : {
            opacity: 1,
            y: 0,
          }
      }
      viewport={
        isFirstCard
          ? undefined
          : {
            once: true,
          }
      }
      transition={
        isFirstCard
          ? undefined
          : {
            duration: 0.35,
            delay: Math.min(index * 0.05, 0.2),
          }
      }
      className="rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-4 shadow-sm"
    >
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs text-stone-400 dark:text-slate-500">
          {formatTimeAgo(solution.createdAt)}
        </p>

        <div className="flex items-center gap-3">
          {solution.isAccepted && (
            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 size={13} />
              Accepted
            </span>
          )}

          <span className="flex items-center gap-1 text-xs text-stone-400 dark:text-slate-500">
            <ArrowUp size={12} className="text-amber-500" />
            {solution.voteCount ?? solution.upvotes ?? 0}
          </span>
        </div>
      </div>

      {problemId ? (
        <Link
          to={`/problems/${problemId}`}
          className="mb-2 block text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
        >
          View problem
        </Link>
      ) : null}

      <p className="line-clamp-3 text-sm leading-relaxed text-stone-700 dark:text-slate-300">
        {solution.content}
      </p>
    </motion.div>
  );
}

// ========================================
// ACTIVITY ITEM
// ========================================

function ActivityItem({ activity, index }) {
  const type = activity.type || activity.action;

  const { icon: Icon, classes } =
    getActivityIcon(type);

  const activityLabel = getActivityLabel(type);

  const problemId =
    activity.problem?._id ||
    activity.problem?.id ||
    activity.problem;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -10,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.25,
        delay: Math.min(index * 0.04, 0.16),
      }}
      className="flex items-center gap-3 py-1"
    >
      <span
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${classes}`}
      >
        <Icon size={14} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-stone-900 dark:text-white">
          {activityLabel}
        </p>

        {activity.detail && (
          <p className="truncate text-xs text-stone-500 dark:text-slate-400">
            {activity.detail}
          </p>
        )}

        {activity.problem?.title && problemId && (
          <Link
            to={`/problems/${problemId}`}
            className="truncate text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
          >
            {activity.problem.title}
          </Link>
        )}
      </div>

      <p className="ml-auto shrink-0 text-xs text-stone-400 dark:text-slate-500">
        {formatTimeAgo(activity.createdAt)}
      </p>
    </motion.div>
  );
}

// ========================================
// PROFILE
// ========================================

export default function Profile() {
  const [tab, setTab] = useState("Problems");

  const { logout } = useAuth();
  const navigate = useNavigate();

  const {
    profile,
    stats,
    activity,
    problems,
    solutions,
    bookmarks,
    isLoading,

    isActivityLoading,
    isLoadingMoreActivity,
    hasMoreActivity,
    loadMoreActivity,

    isProblemsLoading,
    isLoadingMoreProblems,
    hasMoreProblems,
    loadMoreProblems,

    isSolutionsLoading,
    isLoadingMoreSolutions,
    hasMoreSolutions,
    loadMoreSolutions,

    isBookmarksLoading,
    isLoadingMoreBookmarks,
    hasMoreBookmarks,
    loadMoreBookmarks,
    prefetchTab,
  } = useProfile(tab);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch {
      toast.error("Unable to logout");
    }
  };

  // ========================================
  // INITIAL LOADING
  // ========================================

  if (isLoading) {
    return (
      <>
        <Helmet>
          <title>Profile — DevTackle</title>
        </Helmet>

        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-4">
          <div className="overflow-hidden rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 shadow-sm">
            <div className="h-28 animate-pulse bg-stone-200 dark:bg-slate-800 sm:h-36" />

            <div className="space-y-4 px-6 pb-6 sm:px-8 sm:pb-8">
              <div className="-mt-10 h-20 w-20 animate-pulse rounded-2xl bg-stone-300 dark:bg-slate-700" />

              <div className="h-6 w-48 animate-pulse rounded-xl bg-stone-200 dark:bg-slate-800" />

              <div className="h-4 w-32 animate-pulse rounded-xl bg-stone-100 dark:bg-slate-800/60" />

              <div className="h-4 w-3/4 animate-pulse rounded-xl bg-stone-100 dark:bg-slate-800/60" />

              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {Array.from({ length: 6 }, (_, index) => (
                  <div
                    key={index}
                    className="h-16 animate-pulse rounded-2xl bg-stone-100 dark:bg-slate-800/60"
                  />
                ))}
              </div>
            </div>
          </div>

          <LoadingCard />
          <LoadingCard />
        </div>
      </>
    );
  }

  // ========================================
  // PROFILE NOT FOUND
  // ========================================

  if (!profile) {
    return (
      <>
        <Helmet>
          <title>Profile — DevTackle</title>
        </Helmet>

        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-stone-500 dark:text-slate-400">
            Unable to load your profile.
          </p>

          <Link
            to="/"
            className="mt-3 inline-block text-sm font-semibold text-amber-600 dark:text-amber-400 hover:underline"
          >
            Go home
          </Link>
        </div>
      </>
    );
  }

  // ========================================
  // STATS
  // ========================================

  const statsData = [
    {
      value:
        stats?.problemsPosted ??
        profile.problemCount ??
        0,
      label: "Problems",
    },
    {
      value:
        stats?.solutionsPosted ??
        profile.solutionCount ??
        0,
      label: "Solutions",
    },
    {
      value: stats?.acceptedSolutions ?? 0,
      label: "Accepted",
    },
    {
      value: stats?.bookmarks ?? 0,
      label: "Bookmarks",
    },
    {
      value: stats?.likesReceived ?? 0,
      label: "Likes",
    },
    {
      value: stats?.solutionUpvotes ?? 0,
      label: "Upvotes",
    },
  ];

  const avatarUrl = profile.avatar?.url;

  const optimizedAvatarUrl = avatarUrl
    ? getOptimizedCloudinaryUrl(
      avatarUrl,
      128,
      128
    )
    : null;

  const profileName =
    profile.name ||
    profile.username ||
    "Profile";

  return (
    <>
      <Helmet>
        <title>{profileName} — DevTackle</title>
      </Helmet>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* ========================================
            PROFILE HEADER
        ======================================== */}

        <div className="overflow-hidden rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 shadow-sm">
          {/* Ambient High-Tech Cover */}
          <div className="relative h-36 sm:h-44 w-full overflow-hidden bg-gradient-to-br from-stone-900 via-[#131826] to-[#0c101c] border-b border-stone-200/50 dark:border-slate-800/80">
            {/* Ambient Lighting Orbs */}
            <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-amber-500/25 blur-3xl" />
            <div className="absolute left-1/3 -bottom-12 h-44 w-44 rounded-full bg-orange-500/20 blur-3xl" />
            <div className="absolute -left-10 top-2 h-40 w-40 rounded-full bg-emerald-500/15 blur-3xl" />
            {/* Subtle Tech Grid Texture */}
            <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:20px_20px] opacity-15" />
            {/* Top Amber Edge Highlight */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
          </div>

          <div className="px-6 pb-6 sm:px-8 sm:pb-8">
            {/* Avatar + Actions Row */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12 sm:-mt-16">
              {/* Avatar with Ring */}
              <div className="relative inline-block">
                {optimizedAvatarUrl ? (
                  <img
                    src={optimizedAvatarUrl}
                    alt={profile.username || profile.name || "Profile"}
                    width={112}
                    height={112}
                    loading="eager"
                    decoding="async"
                    className="h-24 w-24 sm:h-28 sm:w-28 rounded-3xl border-4 border-white dark:border-[#0f1420] object-cover shadow-xl shadow-stone-950/20 ring-2 ring-amber-500/30 transition-transform duration-300 hover:scale-105"
                  />
                ) : (
                  <div className="grid h-24 w-24 sm:h-28 sm:w-28 place-items-center rounded-3xl border-4 border-white dark:border-[#0f1420] bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 text-2xl sm:text-3xl font-black text-stone-950 shadow-xl ring-2 ring-amber-500/30">
                    {(profile.username || profile.name || "U").charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              {/* Action Buttons: Edit Profile + Logout */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }}>
                  <Link
                    to="/profile/edit"
                    className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 sm:px-5 py-2.5 text-xs sm:text-sm shadow-md shadow-amber-500/20 transition-all duration-200 cursor-pointer"
                  >
                    <Pencil size={15} />
                    <span>Edit Profile</span>
                  </Link>
                </motion.div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleLogout}
                  aria-label="Log out of your account"
                  className="inline-flex items-center gap-2 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/70 dark:bg-rose-950/25 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-rose-600 dark:text-rose-400 px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm cursor-pointer"
                >
                  <LogOut size={15} />
                  <span>Logout</span>
                </motion.button>
              </div>
            </div>

            {/* User Information */}
            <div className="mt-4 sm:mt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-950 dark:text-white">
                  {profile.name || profile.username || "User"}
                </h1>
                {profile.headline && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/25 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:text-amber-400">
                    {profile.headline}
                  </span>
                )}
              </div>

              {profile.username && (
                <p className="mt-0.5 text-sm font-semibold text-amber-600 dark:text-amber-400">
                  @{profile.username}
                </p>
              )}

              {profile.bio && (
                <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-stone-600 dark:text-slate-300">
                  {profile.bio}
                </p>
              )}
            </div>

            {/* Links */}

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-500 dark:text-slate-400">
              {profile.website && (
                <a
                  href={
                    profile.website.startsWith("http")
                      ? profile.website
                      : `https://${profile.website}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-amber-500 dark:hover:text-amber-400"
                >
                  <Globe size={14} />
                  Website
                  <ExternalLink size={11} />
                </a>
              )}

              {profile.github && (
                <a
                  href={
                    profile.github.startsWith("http")
                      ? profile.github
                      : `https://${profile.github}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-amber-500 dark:hover:text-amber-400"
                >
                  <Code2 size={14} />
                  GitHub
                  <ExternalLink size={11} />
                </a>
              )}

              {profile.linkedin && (
                <a
                  href={
                    profile.linkedin.startsWith("http")
                      ? profile.linkedin
                      : `https://${profile.linkedin}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-amber-500 dark:hover:text-amber-400"
                >
                  <Briefcase size={14} />
                  LinkedIn
                  <ExternalLink size={11} />
                </a>
              )}

              {profile.college && (
                <span className="flex items-center gap-1.5">
                  <GraduationCap size={14} />
                  {profile.college}
                </span>
              )}
            </div>

            {/* Stats */}

            <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {statsData.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-stone-50/80 dark:bg-slate-900/80 py-2.5 text-center"
                >
                  <p className="text-base font-extrabold text-stone-950 dark:text-white">
                    {stat.value}
                  </p>

                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Highlights: Streak & Acceptance Rate */}

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Daily Streak Highlight */}
              <div className="flex items-center justify-between rounded-2xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 text-stone-950 font-extrabold shadow-sm">
                    <Flame size={20} className="fill-stone-950" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-stone-900 dark:text-white">
                      Daily Streak
                    </p>
                    <p className="mt-0.5 text-xs text-amber-600 dark:text-amber-400">
                      Best: {profile?.streak?.longestStreak || stats?.longestStreak || 0} days
                    </p>
                  </div>
                </div>

                <p className="text-lg font-extrabold text-amber-600 dark:text-amber-400">
                  {profile?.streak?.currentStreak || stats?.currentStreak || 0}d 🔥
                </p>
              </div>

              {/* Acceptance Rate */}
              {stats ? (
                <div className="flex items-center justify-between rounded-2xl border border-amber-500/20 bg-amber-500/10 dark:bg-amber-500/10 px-4 py-3">
                  <div>
                    <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                      Solution Acceptance Rate
                    </p>
                    <p className="mt-0.5 text-xs text-amber-600/80 dark:text-amber-400/80">
                      Based on submitted solutions
                    </p>
                  </div>

                  <p className="text-lg font-bold text-amber-600 dark:text-amber-400">
                    {stats.acceptanceRate ?? 0}%
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-between rounded-2xl border border-stone-200/60 dark:border-slate-800/60 bg-stone-50/50 dark:bg-slate-900/50 px-4 py-3">
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    Keep contributing solutions to build your acceptance rating.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ========================================
              TABS
          ======================================== */}

          <div className="relative flex gap-1 overflow-x-auto border-t border-stone-200/80 dark:border-slate-800/80 px-6">
            {TABS.map((tabName) => {
              const isActive = tab === tabName;

              return (
                <button
                  key={tabName}
                  type="button"
                  onClick={() => setTab(tabName)}
                  onMouseEnter={() => prefetchTab(tabName)}
                  className={`relative shrink-0 px-3 py-3 text-sm font-semibold transition-colors cursor-pointer ${isActive
                      ? "text-stone-950 dark:text-white"
                      : "text-stone-400 dark:text-slate-500 hover:text-stone-600 dark:hover:text-slate-300"
                    }`}
                >
                  {tabName}

                  {isActive && (
                    <motion.span
                      layoutId="profile-tab-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-amber-500"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 40,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================
            TAB CONTENT
        ======================================== */}

        <div className="mt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{
                opacity: 0,
                y: 5,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -8,
              }}
              transition={{
                duration: 0.2,
              }}
              className="space-y-3"
            >
              {/* ========================================
                  PROBLEMS
              ======================================== */}

              {tab === "Problems" && (
                <>
                  {isProblemsLoading ? (
                    <LoadingCard />
                  ) : problems.length > 0 ? (
                    <>
                      {problems.map((problem, index) => (
                        <ProblemCard
                          key={
                            problem._id ||
                            problem.id ||
                            index
                          }
                          problem={problem}
                          index={index}
                        />
                      ))}

                      {hasMoreProblems && (
                        <div className="flex justify-center pt-2">
                          <button
                            type="button"
                            onClick={() =>
                              loadMoreProblems()
                            }
                            disabled={
                              isLoadingMoreProblems
                            }
                            className="rounded-full border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-2 text-sm font-semibold text-stone-700 dark:text-slate-300 shadow-sm transition-colors hover:bg-stone-50 dark:hover:bg-slate-800 hover:border-amber-500/50 hover:text-amber-500 cursor-pointer active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isLoadingMoreProblems
                              ? "Loading..."
                              : "Load More"}
                          </button>
                        </div>
                      )}

                      {!hasMoreProblems &&
                        problems.length > 0 && (
                          <p className="pt-2 text-center text-xs text-stone-400 dark:text-slate-500">
                            You&apos;ve reached the end
                            of your problems.
                          </p>
                        )}
                    </>
                  ) : (
                    <EmptyState
                      title="No problems yet"
                      description="Problems you create will appear here."
                    />
                  )}
                </>
              )}

              {/* ========================================
                  SOLUTIONS
              ======================================== */}

              {tab === "Solutions" && (
                <>
                  {isSolutionsLoading ? (
                    <LoadingCard />
                  ) : solutions.length > 0 ? (
                    <>
                      {solutions.map((solution, index) => (
                        <SolutionCard
                          key={
                            solution._id ||
                            solution.id ||
                            index
                          }
                          solution={solution}
                          index={index}
                        />
                      ))}

                      {hasMoreSolutions && (
                        <div className="flex justify-center pt-2">
                          <button
                            type="button"
                            onClick={() =>
                              loadMoreSolutions()
                            }
                            disabled={
                              isLoadingMoreSolutions
                            }
                            className="rounded-full border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-2 text-sm font-semibold text-stone-700 dark:text-slate-300 shadow-sm transition-colors hover:bg-stone-50 dark:hover:bg-slate-800 hover:border-amber-500/50 hover:text-amber-500 cursor-pointer active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isLoadingMoreSolutions
                              ? "Loading..."
                              : "Load More"}
                          </button>
                        </div>
                      )}

                      {!hasMoreSolutions &&
                        solutions.length > 0 && (
                          <p className="pt-2 text-center text-xs text-stone-400 dark:text-slate-500">
                            You&apos;ve reached the end
                            of your solutions.
                          </p>
                        )}
                    </>
                  ) : (
                    <EmptyState
                      title="No solutions yet"
                      description="Solutions you submit will appear here."
                    />
                  )}
                </>
              )}

              {/* ========================================
                  BOOKMARKS
              ======================================== */}

              {tab === "Bookmarks" && (
                <>
                  {isBookmarksLoading ? (
                    <LoadingCard />
                  ) : bookmarks.length > 0 ? (
                    <>
                      {bookmarks.map((bookmark, index) => {
                        const problem =
                          bookmark.problem ||
                          bookmark;

                        return (
                          <ProblemCard
                            key={
                              bookmark._id ||
                              problem._id ||
                              index
                            }
                            problem={problem}
                            index={index}
                          />
                        );
                      })}

                      {hasMoreBookmarks && (
                        <div className="flex justify-center pt-2">
                          <button
                            type="button"
                            onClick={() =>
                              loadMoreBookmarks()
                            }
                            disabled={
                              isLoadingMoreBookmarks
                            }
                            className="rounded-full border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-2 text-sm font-semibold text-stone-700 dark:text-slate-300 shadow-sm transition-colors hover:bg-stone-50 dark:hover:bg-slate-800 hover:border-amber-500/50 hover:text-amber-500 cursor-pointer active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isLoadingMoreBookmarks
                              ? "Loading..."
                              : "Load More"}
                          </button>
                        </div>
                      )}

                      {!hasMoreBookmarks &&
                        bookmarks.length > 0 && (
                          <p className="pt-2 text-center text-xs text-stone-400 dark:text-slate-500">
                            You&apos;ve reached the end
                            of your bookmarks.
                          </p>
                        )}
                    </>
                  ) : (
                    <EmptyState
                      title="No bookmarks yet"
                      description="Problems you bookmark will appear here."
                    />
                  )}
                </>
              )}

              {/* ========================================
                  ACTIVITY
              ======================================== */}

              {tab === "Activity" && (
                <>
                  {isActivityLoading ? (
                    <LoadingCard />
                  ) : activity.length > 0 ? (
                    <>
                      <div className="space-y-4 rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-4 shadow-sm">
                        {activity.map((item, index) => (
                          <ActivityItem
                            key={
                              item._id ||
                              item.id ||
                              index
                            }
                            activity={item}
                            index={index}
                          />
                        ))}
                      </div>

                      {hasMoreActivity && (
                        <div className="flex justify-center pt-2">
                          <button
                            type="button"
                            onClick={() =>
                              loadMoreActivity()
                            }
                            disabled={
                              isLoadingMoreActivity
                            }
                            className="rounded-full border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-2 text-sm font-semibold text-stone-700 dark:text-slate-300 shadow-sm transition-colors hover:bg-stone-50 dark:hover:bg-slate-800 hover:border-amber-500/50 hover:text-amber-500 cursor-pointer active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isLoadingMoreActivity
                              ? "Loading..."
                              : "Load More"}
                          </button>
                        </div>
                      )}

                      {!hasMoreActivity &&
                        activity.length > 0 && (
                          <p className="pt-2 text-center text-xs text-stone-400 dark:text-slate-500">
                            You&apos;ve reached the end
                            of your activity.
                          </p>
                        )}
                    </>
                  ) : (
                    <EmptyState
                      title="No activity yet"
                      description="Your activity will appear here."
                    />
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
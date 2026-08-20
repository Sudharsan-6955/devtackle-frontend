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
      return "bg-indigo-50 text-indigo-600";

    case "Backend":
      return "bg-emerald-50 text-emerald-600";

    case "Database":
      return "bg-amber-50 text-amber-600";

    case "DevOps":
      return "bg-cyan-50 text-cyan-600";

    case "Mobile":
      return "bg-violet-50 text-violet-600";

    case "Security":
      return "bg-rose-50 text-rose-600";

    default:
      return "bg-slate-100 text-slate-600";
  }
};

const getStatusClasses = (status) =>
  status === "solved"
    ? "bg-emerald-50 text-emerald-600"
    : "bg-slate-100 text-slate-500";

const getActivityIcon = (type) => {
  switch (type) {
    case "problem_created":
    case "created_problem":
      return {
        icon: Plus,
        classes: "bg-indigo-50 text-indigo-500",
      };

    case "solution_added":
    case "submitted_solution":
      return {
        icon: MessageSquare,
        classes: "bg-cyan-50 text-cyan-500",
      };

    case "solution_accepted":
    case "accepted_solution":
      return {
        icon: CheckCircle2,
        classes: "bg-emerald-50 text-emerald-500",
      };

    case "problem_liked":
    case "liked_problem":
      return {
        icon: Heart,
        classes: "bg-rose-50 text-rose-500",
      };

    case "solution_upvoted":
    case "upvoted_solution":
      return {
        icon: ArrowUp,
        classes: "bg-amber-50 text-amber-500",
      };

    case "bookmark_added":
    case "bookmarked_problem":
      return {
        icon: Bookmark,
        classes: "bg-violet-50 text-violet-500",
      };

    default:
      return {
        icon: Plus,
        classes: "bg-slate-100 text-slate-500",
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
    <div className="rounded-xl border border-slate-200/70 bg-white p-5 ">
      <div className="animate-pulse space-y-3">
        <div className="h-4 w-32 rounded bg-slate-200" />
        <div className="h-4 w-3/4 rounded bg-slate-200" />
        <div className="h-3 w-24 rounded bg-slate-100" />
      </div>
    </div>
  );
}

// ========================================
// EMPTY STATE
// ========================================

function EmptyState({ title, description }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 bg-white p-10 text-center">
      <p className="text-sm font-medium text-slate-700">
        {title}
      </p>

      <p className="mt-1 text-xs text-slate-400">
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
      className="rounded-xl border border-slate-200/70 bg-white p-4 transition-shadow hover:shadow-md"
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
          className="text-sm font-medium text-indigo-700 hover:underline"
        >
          {problem.title}
        </Link>
      ) : (
        <p className="text-sm font-medium text-slate-800">
          {problem.title}
        </p>
      )}

      <div className="mt-2 flex items-center justify-between">
        <p className="text-xs text-slate-400">
          {formatTimeAgo(problem.createdAt)}
        </p>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Heart size={12} />
            {problem.likes ?? problem.voteCount ?? 0}
          </span>

          <span className="flex items-center gap-1">
            <MessageSquare size={12} />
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
      className="rounded-xl border border-slate-200/70 bg-white p-4"
    >
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs text-slate-400">
          {formatTimeAgo(solution.createdAt)}
        </p>

        <div className="flex items-center gap-3">
          {solution.isAccepted && (
            <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
              <CheckCircle2 size={13} />
              Accepted
            </span>
          )}

          <span className="flex items-center gap-1 text-xs text-slate-400">
            <ArrowUp size={12} />
            {solution.voteCount ?? solution.upvotes ?? 0}
          </span>
        </div>
      </div>

      {problemId ? (
        <Link
          to={`/problems/${problemId}`}
          className="mb-2 block text-xs font-medium text-indigo-600 hover:underline"
        >
          View problem
        </Link>
      ) : null}

      <p className="line-clamp-3 text-sm leading-relaxed text-slate-700">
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
        <p className="text-sm font-medium text-slate-800">
          {activityLabel}
        </p>

        {activity.detail && (
          <p className="truncate text-xs text-slate-500">
            {activity.detail}
          </p>
        )}

        {activity.problem?.title && problemId && (
          <Link
            to={`/problems/${problemId}`}
            className="truncate text-xs text-indigo-600 hover:underline"
          >
            {activity.problem.title}
          </Link>
        )}
      </div>

      <p className="ml-auto shrink-0 text-xs text-slate-400">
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
          <title>Profile — DevSolve</title>
        </Helmet>

        <div className="mx-auto max-w-3xl space-y-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm">
            <div className="h-24 animate-pulse bg-slate-200 sm:h-28" />

            <div className="space-y-4 px-6 pb-6">
              <div className="-mt-8 h-16 w-16 animate-pulse rounded-2xl bg-slate-300" />

              <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />

              <div className="h-4 w-28 animate-pulse rounded bg-slate-100" />

              <div className="h-4 w-3/4 animate-pulse rounded bg-slate-100" />

              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {Array.from({ length: 6 }, (_, index) => (
                  <div
                    key={index}
                    className="h-14 animate-pulse rounded-xl bg-slate-100"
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
          <title>Profile — DevSolve</title>
        </Helmet>

        <div className="mx-auto max-w-3xl py-20 text-center">
          <p className="text-sm text-slate-500">
            Unable to load your profile.
          </p>

          <Link
            to="/"
            className="mt-3 inline-block text-sm font-medium text-indigo-600 hover:underline"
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
      84,
      84
    )
    : null;

  const profileName =
    profile.name ||
    profile.username ||
    "Profile";

  return (
    <>
      <Helmet>
        <title>{profileName} — DevSolve</title>
      </Helmet>

      <div className="mx-auto max-w-3xl mt-4">
        {/* ========================================
            PROFILE HEADER
        ======================================== */}

        <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm">
          {/* Cover */}

          <div className="h-24 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-400 sm:h-28" />

          <div className="px-6 pb-6">
            {/* Avatar + Actions */}

            <div className="-mt-8 flex items-start justify-between">
              {optimizedAvatarUrl ? (
                <img
                  src={optimizedAvatarUrl}
                  alt={profile.name || profile.username}
                  width={64}
                  height={64}
                  loading="eager"
                  decoding="async"
                  className="h-16 w-16 rounded-2xl border-4 border-white object-cover shadow-sm"
                />
              ) : (
                <div className="grid h-16 w-16 place-items-center rounded-2xl border-4 border-white bg-gradient-to-br from-indigo-500 to-violet-500 text-lg font-semibold text-white shadow-sm">
                  {getInitials(profile.name)}
                </div>
              )}

              <div className="mt-10 flex items-center gap-2 sm:gap-3">
                <motion.div
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/profile/edit"
                    className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 sm:px-4"
                  >
                    <Pencil size={13} />

                    <span className="hidden sm:inline">
                      Edit Profile
                    </span>

                    <span className="sm:hidden">
                      Edit
                    </span>
                  </Link>
                </motion.div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  aria-label="Log out of your account"
                  className="flex items-center gap-1.5 rounded-full border border-rose-100 px-3 py-1.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 sm:px-4"
                >
                  <LogOut size={13} />

                  <span className="hidden sm:inline">
                    Logout
                  </span>
                </motion.button>
              </div>
            </div>

            {/* User Information */}

            <h1 className="mt-3 text-xl font-semibold text-slate-900">
              {profile.name || "Unnamed User"}
            </h1>

            <p className="text-sm text-slate-400">
              @{profile.username}
            </p>

            {profile.bio && (
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                {profile.bio}
              </p>
            )}

            {/* Links */}

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
              {profile.website && (
                <a
                  href={
                    profile.website.startsWith("http")
                      ? profile.website
                      : `https://${profile.website}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-indigo-600"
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
                  className="flex items-center gap-1.5 hover:text-indigo-600"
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
                  className="flex items-center gap-1.5 hover:text-indigo-600"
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
                  className="rounded-xl bg-slate-50 py-2.5 text-center"
                >
                  <p className="text-base font-semibold text-slate-900">
                    {stat.value}
                  </p>

                  <p className="text-xs text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Acceptance Rate */}

            {stats && (
              <div className="mt-4 flex items-center justify-between rounded-xl bg-indigo-50/60 px-4 py-3">
                <div>
                  <p className="text-xs font-medium text-indigo-700">
                    Solution Acceptance Rate
                  </p>

                  <p className="mt-0.5 text-xs text-indigo-500">
                    Based on your submitted solutions
                  </p>
                </div>

                <p className="text-lg font-semibold text-indigo-700">
                  {stats.acceptanceRate ?? 0}%
                </p>
              </div>
            )}
          </div>

          {/* ========================================
              TABS
          ======================================== */}

          <div className="relative flex gap-1 overflow-x-auto border-t border-slate-100 px-6">
            {TABS.map((tabName) => {
              const isActive = tab === tabName;

              return (
                <button
                  key={tabName}
                  type="button"
                  onClick={() => setTab(tabName)}
                  className={`relative shrink-0 px-3 py-3 text-sm font-medium transition-colors ${isActive
                      ? "text-slate-900"
                      : "text-slate-400 hover:text-slate-600"
                    }`}
                >
                  {tabName}

                  {isActive && (
                    <motion.span
                      layoutId="profile-tab-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-indigo-600"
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
                            className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isLoadingMoreProblems
                              ? "Loading..."
                              : "Load More"}
                          </button>
                        </div>
                      )}

                      {!hasMoreProblems &&
                        problems.length > 0 && (
                          <p className="pt-2 text-center text-xs text-slate-400">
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
                            className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isLoadingMoreSolutions
                              ? "Loading..."
                              : "Load More"}
                          </button>
                        </div>
                      )}

                      {!hasMoreSolutions &&
                        solutions.length > 0 && (
                          <p className="pt-2 text-center text-xs text-slate-400">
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
                            className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isLoadingMoreBookmarks
                              ? "Loading..."
                              : "Load More"}
                          </button>
                        </div>
                      )}

                      {!hasMoreBookmarks &&
                        bookmarks.length > 0 && (
                          <p className="pt-2 text-center text-xs text-slate-400">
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
                      <div className="space-y-4 rounded-xl border border-slate-200/70 bg-white p-4">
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
                            className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isLoadingMoreActivity
                              ? "Loading..."
                              : "Load More"}
                          </button>
                        </div>
                      )}

                      {!hasMoreActivity &&
                        activity.length > 0 && (
                          <p className="pt-2 text-center text-xs text-slate-400">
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
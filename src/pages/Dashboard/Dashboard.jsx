import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText,
  MessageSquare,
  Bookmark,
  Bell,
  Plus,
  Compass,
  User,
  Trophy,
  Heart,
  CheckCircle2,
  ArrowUp,
} from "lucide-react";

import { useAuth } from "../../context/useAuth";
import { useProfile } from "../profile/hooks/useProfile";
import { useRecentActivity } from "../Profile/hooks/useRecentActivity";
import { useNotifications } from "../Notifications/hooks/useNotifications";

const QUICK_ACTIONS = [
  {
    to: "/problems/new",
    label: "Create Problem",
    icon: Plus,
    primary: true,
  },
  {
    to: "/explore",
    label: "Explore",
    icon: Compass,
  },
  {
    to: "/bookmarks",
    label: "Bookmarks",
    icon: Bookmark,
  },
  {
    to: "/profile",
    label: "My Profile",
    icon: User,
  },
];

const formatTimeAgo = (date) => {
  if (!date) return "";

  const now = new Date();
  const created = new Date(date);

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

  return created.toLocaleDateString();
};

const getActivityIcon = (activity) => {
  const type = activity?.type || activity?.action;

  switch (type) {
    case "problem_created":
    case "created_problem":
      return {
        icon: Plus,
        color: "text-indigo-500",
      };

    case "solution_added":
    case "submitted_solution":
    case "solution_submitted":
      return {
        icon: MessageSquare,
        color: "text-indigo-500",
      };

    case "solution_accepted":
    case "accepted_solution":
      return {
        icon: CheckCircle2,
        color: "text-emerald-500",
      };

    case "problem_liked":
    case "liked_problem":
      return {
        icon: Heart,
        color: "text-rose-500",
      };

    case "solution_upvoted":
    case "upvoted_solution":
      return {
        icon: ArrowUp,
        color: "text-amber-500",
      };

    case "bookmark_added":
    case "bookmarked_problem":
      return {
        icon: Bookmark,
        color: "text-violet-500",
      };

    default:
      return {
        icon: MessageSquare,
        color: "text-slate-400",
      };
  }
};

const getActivityLabel = (activity) => {
  const type = activity?.type || activity?.action;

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



export default function Dashboard() {
  const { user } = useAuth();

  const {
    profile,
    stats,
    isLoading,
  } = useProfile();

  const {
    recentActivities,
    isRecentActivityLoading,
  } = useRecentActivity();

  const { unreadCount } = useNotifications();
  //render only activities from the last 3 days, sorted by most recent first, and limit to 10 activities


  /*
   * ----------------------------------------
   * DASHBOARD DATA
   * ----------------------------------------
   */

  const currentUser = profile || user;

  const firstName =
    currentUser?.name?.split(" ")[0] || "there";

  const statsData = [
    {
      icon: FileText,
      value: stats?.problemsPosted ?? 0,
      label: "Problems Posted",
      tint: "bg-indigo-50 text-indigo-600",
    },
    {
      icon: MessageSquare,
      value: stats?.solutionsPosted ?? 0,
      label: "Solutions Given",
      tint: "bg-cyan-50 text-cyan-600",
    },
    {
      icon: Bookmark,
      value: stats?.bookmarks ?? 0,
      label: "Bookmarks",
      tint: "bg-amber-50 text-amber-600",
    },
    {
      icon: Bell,
      value: unreadCount,
      label: "Notifications",
      tint: "bg-rose-50 text-rose-600",
    },
  ];

  /*
   * ----------------------------------------
   * LOADING
   * ----------------------------------------
   */

  if (isLoading) {
    return (
      <>
        <Helmet>
          <title>Dashboard — DevSolve</title>
        </Helmet>

        <div className="mx-auto w-full max-w-7xl space-y-8 overflow-x-hidden px-4 py-2 sm:px-6 sm:py-4 lg:px-8 lg:py-6">
          {/* Greeting skeleton */}
          <div className="h-48 w-full animate-pulse rounded-[28px] bg-slate-200" />

          {/* Stats skeleton */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-36 min-w-0 animate-pulse rounded-3xl bg-slate-200"
              />
            ))}
          </div>

          {/* Content skeleton */}
          <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="h-72 min-w-0 animate-pulse rounded-3xl bg-slate-200" />

            <div className="min-w-0 space-y-6">
              <div className="h-64 animate-pulse rounded-3xl bg-slate-200" />
              <div className="h-40 animate-pulse rounded-3xl bg-slate-200" />
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Dashboard — DevSolve</title>
      </Helmet>

      <div className="mx-auto w-full max-w-7xl space-y-8 overflow-x-hidden px-4 py-2 sm:px-6 sm:py-4 lg:px-8 lg:py-6">
        {/* ========================================
            GREETING BANNER
        ======================================== */}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full overflow-hidden rounded-[28px] bg-linear-to-r from-indigo-600 via-violet-600 to-cyan-400 px-5 py-6 text-white shadow-lg shadow-indigo-200/50 sm:px-8 sm:py-8"
        >
          <p className="flex items-center gap-1.5 text-sm font-medium text-white/85">
            Good morning
            <span>👋</span>
          </p>

          <h1 className="mt-1 break-words text-3xl font-bold tracking-tight sm:text-4xl">
            Welcome back, {firstName}
          </h1>

          <p className="mt-2 max-w-2xl break-words text-sm leading-6 text-white/85 sm:text-base">
            You have {statsData[3].value} unread notifications and{" "}
            {stats?.solutionsPosted ?? 0} solutions contributed on
            DevSolve.
          </p>
        </motion.div>

        {/* ========================================
            STAT CARDS
        ======================================== */}

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            show: {
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.15,
              },
            },
          }}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {statsData.map(
            ({ icon: Icon, value, label, tint }) => (
              <motion.div
                key={label}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 16,
                  },
                  show: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
              >
                <span
                  className={`mb-3 inline-grid h-10 w-10 place-items-center rounded-full ${tint}`}
                >
                  <Icon size={17} />
                </span>

                <p className="truncate text-2xl font-bold text-slate-950 sm:text-3xl">
                  {value}
                </p>

                <p className="mt-1 break-words text-xs font-medium text-slate-500 sm:text-sm">
                  {label}
                </p>
              </motion.div>
            )
          )}
        </motion.div>

        {/* ========================================
    MAIN CONTENT
======================================== */}

        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">

          {/* ======================================
      RIGHT SIDEBAR
      MOBILE: SHOW FIRST
      1. Reputation
      2. Solution Acceptance
      3. Quick Actions

      DESKTOP: STAYS ON RIGHT
  ====================================== */}

          <div className="order-1 min-w-0 space-y-6 lg:order-2">

            {/* ====================================
        REPUTATION
    ==================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.5,
                delay: 0.1,
              }}
              className="min-w-0 overflow-hidden rounded-3xl border border-indigo-100 bg-linear-to-br from-indigo-50 to-cyan-50 p-5"
            >
              <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                <Trophy
                  size={14}
                  className="shrink-0 text-amber-500"
                />

                Reputation
              </p>

              <p className="mt-1 text-3xl font-bold text-indigo-700">
                {stats?.solutionUpvotes ?? 0}
              </p>

              <p className="mb-3 text-sm text-slate-500">
                Solution upvotes
              </p>

              <div className="h-1.5 overflow-hidden rounded-full bg-white/70">
                <motion.div
                  initial={{
                    width: 0,
                  }}
                  whileInView={{
                    width:
                      stats?.solutionUpvotes > 0
                        ? "60%"
                        : "0%",
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 1,
                    ease: [
                      0.22,
                      1,
                      0.36,
                      1,
                    ],
                  }}
                  className="h-full rounded-full bg-linear-to-r from-indigo-500 to-cyan-400"
                />
              </div>
            </motion.div>


            {/* ====================================
        ACCEPTANCE RATE
    ==================================== */}

            {stats && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.15,
                }}
                className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-5 shadow-sm"
              >
                <p className="text-sm font-semibold text-slate-700">
                  Solution Acceptance
                </p>

                <div className="mt-3 flex min-w-0 items-end justify-between gap-3">
                  <p className="text-3xl font-bold text-indigo-700">
                    {stats.acceptanceRate ?? 0}%
                  </p>

                  <p className="shrink-0 text-xs text-slate-400">
                    {stats.acceptedSolutions ?? 0} accepted
                  </p>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    animate={{
                      width: `${Math.min(
                        stats.acceptanceRate ?? 0,
                        100
                      )}%`,
                    }}
                    transition={{
                      duration: 0.8,
                    }}
                    className="h-full rounded-full bg-indigo-500"
                  />
                </div>
              </motion.div>
            )}


            {/* ====================================
        QUICK ACTIONS
    ==================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.5,
              }}
              className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Quick Actions
              </h2>

              <div className="min-w-0 space-y-2">
                {QUICK_ACTIONS.map(
                  ({
                    to,
                    label,
                    icon: Icon,
                    primary,
                  }) => (
                    <Link
                      key={to}
                      to={to}
                      className="block w-full"
                    >
                      <motion.div
                        whileHover={{
                          y: -1,
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        className={`my-2 flex w-full min-w-0 items-center gap-2.5 overflow-hidden rounded-2xl px-3 py-3 text-sm font-semibold transition-colors ${primary
                          ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200 hover:bg-indigo-700"
                          : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                          }`}
                      >
                        <Icon
                          size={15}
                          className="shrink-0"
                        />

                        <span className="truncate">
                          {label}
                        </span>
                      </motion.div>
                    </Link>
                  )
                )}
              </div>
            </motion.div>

          </div>


          {/* ======================================
      RECENT ACTIVITY
      MOBILE: SHOW LAST
      DESKTOP: SHOW LEFT
  ====================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.5,
            }}
            className="order-2 min-w-0 w-full max-w-full overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-6 lg:order-1"
          >

            {/* Header */}

            <div className="mb-5 flex min-w-0 items-center justify-between gap-3">
              <h2 className="min-w-0 truncate text-xl font-bold text-slate-950">
                Recent Activity
              </h2>

              <Link
                to="/profile"
                className="shrink-0 text-xs font-medium text-indigo-600 hover:underline"
              >
                View all
              </Link>
            </div>


            {/* Loading */}

            {isRecentActivityLoading ? (
              <div className="min-w-0 space-y-5">
                {Array.from({
                  length: 4,
                }).map((_, index) => (
                  <div
                    key={index}
                    className="flex min-w-0 gap-3"
                  >
                    <div className="h-5 w-5 shrink-0 animate-pulse rounded-full bg-slate-200" />

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="h-4 w-32 max-w-full animate-pulse rounded bg-slate-200" />

                      <div className="h-4 w-full max-w-md animate-pulse rounded bg-slate-200" />

                      <div className="h-3 w-16 animate-pulse rounded bg-slate-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : recentActivities.length > 0 ? (

              <ul className="min-w-0 w-full max-w-full space-y-5">

                {recentActivities.map(
                  (item, index) => {

                    const {
                      icon: Icon,
                      color,
                    } = getActivityIcon(item);

                    const activityLabel =
                      getActivityLabel(item);

                    const problemId =
                      item?.problem?._id ||
                      item?.problem?.id ||
                      item?.problem;

                    return (
                      <motion.li
                        key={
                          item._id ||
                          item.id ||
                          index
                        }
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
                          duration: 0.35,
                          delay: index * 0.05,
                        }}
                        className="flex min-w-0 w-full max-w-full gap-3"
                      >

                        {/* Activity Icon */}

                        <span
                          className={`mt-0.5 shrink-0 ${color}`}
                        >
                          <Icon
                            size={18}
                            strokeWidth={1.8}
                          />
                        </span>


                        {/* Activity Content */}

                        <div className="min-w-0 flex-1 overflow-hidden">

                          {/* Action Name */}

                          <p className="min-w-0 break-words text-sm font-medium leading-snug text-slate-700 sm:text-base">
                            {activityLabel}
                          </p>


                          {/* Problem Title */}

                          {item?.problem?.title &&
                            problemId ? (
                            <Link
                              to={`/problems/${problemId}`}
                              className="mt-1 block w-full max-w-full break-words text-sm font-medium leading-5 text-indigo-600 hover:underline sm:text-base"
                            >
                              {item.problem.title}
                            </Link>
                          ) : item?.title ? (
                            <p className="mt-1 w-full max-w-full break-words text-sm leading-5 text-indigo-600 sm:text-base">
                              {item.title}
                            </p>
                          ) : null}


                          {/* Time */}

                          <p className="mt-1 text-xs text-slate-400">
                            {formatTimeAgo(
                              item.createdAt
                            )}
                          </p>

                        </div>

                      </motion.li>
                    );
                  }
                )}

              </ul>

            ) : (

              /* Empty State */

              <div className="py-10 text-center">
                <MessageSquare
                  size={28}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-2 text-sm font-medium text-slate-600">
                  No recent activity
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Your recent actions will appear here.
                </p>
              </div>
            )}

          </motion.div>

        </div>
      </div>
    </>
  );
}
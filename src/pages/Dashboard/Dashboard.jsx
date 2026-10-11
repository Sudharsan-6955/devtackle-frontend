import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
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
  Flame,
  Zap,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../../context/useAuth";
import { useProfile } from "../Profile/hooks/useProfile";
import { useRecentActivity } from "../Profile/hooks/useRecentActivity";
import { useNotifications } from "../Notifications/hooks/useNotifications";
import { getMyStreakApi } from "../../api/user.api";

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

const getDynamicGreeting = () => {
  const hour = new Date().getHours();
  // 🌅 12:00 AM – 11:59 AM: Good morning
  if (hour < 12) {
    return { text: "Good morning", emoji: "🌅" };
  }
  // ☀️ 12:00 PM – 3:59 PM: Good afternoon
  if (hour >= 12 && hour < 16) {
    return { text: "Good afternoon", emoji: "☀️" };
  }
  // 🌇 4:00 PM – 6:59 PM: Good evening
  if (hour >= 16 && hour < 19) {
    return { text: "Good evening", emoji: "🌇" };
  }
  // 🌙 7:00 PM – 11:59 PM: Good night
  return { text: "Good night", emoji: "🌙" };
};

const getActivityIcon = (activity) => {
  const type = activity?.type || activity?.action;

  switch (type) {
    case "problem_created":
    case "created_problem":
      return {
        icon: Plus,
        color: "text-amber-500",
      };

    case "solution_added":
    case "submitted_solution":
    case "solution_submitted":
      return {
        icon: MessageSquare,
        color: "text-orange-500",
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
        color: "text-amber-500",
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

  const { data: streakResponse } = useQuery({
    queryKey: ["user-streak"],
    queryFn: getMyStreakApi,
    enabled: Boolean(user),
    staleTime: 1000 * 60 * 5,
  });

  const streakData = streakResponse?.data || {
    currentStreak: user?.streak?.currentStreak || 0,
    longestStreak: user?.streak?.longestStreak || 0,
    isActiveToday: false,
    weekProgress: [],
  };


  /*
   * ----------------------------------------
   * DASHBOARD DATA
   * ----------------------------------------
   */

  const currentUser = profile || user;

  const displayName =
    currentUser?.username
      ? `@${currentUser.username}`
      : currentUser?.name?.split(" ")[0] || "there";

  const greeting = getDynamicGreeting();

  const statsData = [
    {
      icon: FileText,
      value: stats?.problemsPosted ?? 0,
      label: "Problems Posted",
      tint: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      icon: MessageSquare,
      value: stats?.solutionsPosted ?? 0,
      label: "Solutions Given",
      tint: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    },
    {
      icon: Bookmark,
      value: stats?.bookmarks ?? 0,
      label: "Bookmarks",
      tint: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      icon: Bell,
      value: unreadCount,
      label: "Notifications",
      tint: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    },
  ];

  /*
   * ----------------------------------------
   * LOADING (Only if no cached user session)
   * ----------------------------------------
   */

  if (isLoading && !currentUser) {
    return (
      <>
        <Helmet>
          <title>Dashboard — DevTackle</title>
        </Helmet>

        <div className="mx-auto w-full max-w-7xl space-y-8 overflow-x-hidden px-4 py-2 sm:px-6 sm:py-4 lg:px-8 lg:py-6">
          {/* Greeting skeleton */}
          <div className="h-48 w-full animate-pulse rounded-[28px] bg-stone-200 dark:bg-slate-800" />

          {/* Stats skeleton */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-36 min-w-0 animate-pulse rounded-3xl bg-stone-200 dark:bg-slate-800"
              />
            ))}
          </div>

          {/* Content skeleton */}
          <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="h-72 min-w-0 animate-pulse rounded-3xl bg-stone-200 dark:bg-slate-800" />

            <div className="min-w-0 space-y-6">
              <div className="h-64 animate-pulse rounded-3xl bg-stone-200 dark:bg-slate-800" />
              <div className="h-40 animate-pulse rounded-3xl bg-stone-200 dark:bg-slate-800" />
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Dashboard — DevTackle</title>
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
          className="w-full overflow-hidden rounded-[28px] bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-5 py-6 text-stone-950 shadow-lg shadow-amber-500/20 sm:px-8 sm:py-8"
        >
          <p className="flex items-center gap-1.5 text-sm font-semibold text-stone-900/90">
            {greeting.text}
            <span>{greeting.emoji}</span>
          </p>

          <h1 className="mt-1 break-words text-3xl font-extrabold tracking-tight sm:text-4xl">
            Welcome back, {displayName}
          </h1>

          <p className="mt-2 max-w-2xl break-words text-sm leading-6 text-stone-900/80 sm:text-base">
            You have {statsData[3].value} unread notifications and{" "}
            {stats?.solutionsPosted ?? 0} solutions contributed on
            DevTackle.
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
                className="min-w-0 overflow-hidden rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-4 shadow-sm transition-all hover:border-amber-500/40 dark:hover:border-amber-500/30 sm:p-5"
              >
                <span
                  className={`mb-3 inline-grid h-10 w-10 place-items-center rounded-full ${tint}`}
                >
                  <Icon size={17} />
                </span>

                <p className="truncate text-2xl font-extrabold text-stone-950 dark:text-white sm:text-3xl">
                  {value}
                </p>

                <p className="mt-1 break-words text-xs font-medium text-stone-500 dark:text-slate-400 sm:text-sm">
                  {label}
                </p>
              </motion.div>
            )
          )}
        </motion.div>

        {/* ========================================
            STREAK TRACKER WIDGET
        ======================================== */}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative overflow-hidden rounded-[24px] border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent dark:from-amber-500/[0.07] dark:via-transparent dark:to-transparent bg-white/95 dark:bg-[#0f1420]/95 p-5 shadow-sm backdrop-blur-md transition-all hover:border-amber-500/40 sm:p-6"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Left: Flame & Streak count */}
            <div className="flex items-center gap-4">
              <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-stone-950 shadow-lg shadow-amber-500/30">
                <Flame size={28} className="fill-stone-950 animate-pulse" />
                <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-stone-950 text-[10px] font-extrabold text-amber-400 ring-2 ring-amber-500">
                  ⚡
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-extrabold tracking-tight text-stone-950 dark:text-white sm:text-2xl">
                    {streakData.currentStreak} Day Streak
                  </h2>
                  {streakData.isActiveToday ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/30">
                      <CheckCircle2 size={12} /> Active Today
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-bold text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/30">
                      <Zap size={12} /> Keep Active
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs text-stone-500 dark:text-slate-400 sm:text-sm">
                  {streakData.isActiveToday
                    ? "Great job! Your streak is safely recorded for today."
                    : "Post a problem or share a solution today to extend your streak!"}
                  <span className="ml-2 font-semibold text-amber-600 dark:text-amber-400">
                    (Best: {streakData.longestStreak} days)
                  </span>
                </p>
              </div>
            </div>

            {/* Right: 7-Day Rolling Weekly Tracker */}
            <div className="flex min-h-[58px] items-center justify-between gap-1.5 sm:gap-2.5 self-center lg:self-auto">
              {(streakData.weekProgress && streakData.weekProgress.length > 0
                ? streakData.weekProgress
                : ["M", "T", "W", "T", "F", "S", "S"].map((name) => ({ dayName: name, isActive: false }))
              ).map((day, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center gap-1.5 text-center"
                >
                  <span className="text-[11px] font-bold text-stone-500 dark:text-slate-400">
                    {day.dayName}
                  </span>

                  <div
                    title={day.date ? `${day.date}: ${day.isActive ? "Active" : "Inactive"}` : "Weekly progress"}
                    className={`grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-xl text-xs font-bold transition-transform hover:scale-110 ${
                      day.isActive
                        ? "bg-gradient-to-tr from-amber-500 to-orange-500 text-stone-950 shadow-md shadow-amber-500/30"
                        : day.isToday
                        ? "border-2 border-dashed border-amber-500/70 bg-amber-500/10 text-amber-600 dark:text-amber-400 animate-pulse"
                        : "border border-stone-200 dark:border-slate-800 bg-stone-100 dark:bg-slate-800/60 text-stone-400 dark:text-slate-500"
                    }`}
                  >
                    {day.isActive ? (
                      <Flame size={16} className="fill-stone-950" />
                    ) : day.isToday ? (
                      "⏳"
                    ) : (
                      "•"
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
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
              className="min-w-0 overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-amber-500/10 dark:from-[#131926] dark:to-[#171f30] p-5"
            >
              <p className="flex items-center gap-1.5 text-sm font-semibold text-stone-700 dark:text-slate-300">
                <Trophy
                  size={14}
                  className="shrink-0 text-amber-500"
                />

                Reputation
              </p>

              <p className="mt-1 text-3xl font-extrabold text-amber-600 dark:text-amber-400">
                {stats?.solutionUpvotes ?? 0}
              </p>

              <p className="mb-3 text-sm text-stone-500 dark:text-slate-400">
                Solution upvotes
              </p>

              <div className="h-1.5 overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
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
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500"
                />
              </div>
            </motion.div>


            {/* ====================================
        ACCEPTANCE RATE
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
                delay: 0.15,
              }}
              className="min-w-0 overflow-hidden rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-5 shadow-sm"
            >
              <p className="text-sm font-semibold text-stone-700 dark:text-slate-300">
                Solution Acceptance
              </p>

              <div className="mt-3 flex min-w-0 items-end justify-between gap-3">
                <p className="text-3xl font-extrabold text-amber-600 dark:text-amber-400">
                  {stats?.acceptanceRate ?? 0}%
                </p>

                <p className="shrink-0 text-xs text-stone-400 dark:text-slate-500">
                  {stats?.acceptedSolutions ?? 0} accepted
                </p>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-stone-100 dark:bg-slate-800">
                <motion.div
                  initial={{
                    width: 0,
                  }}
                  animate={{
                    width: `${Math.min(
                      stats?.acceptanceRate ?? 0,
                      100
                    )}%`,
                  }}
                  transition={{
                    duration: 0.8,
                  }}
                  className="h-full rounded-full bg-emerald-500"
                />
              </div>
            </motion.div>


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
              className="min-w-0 overflow-hidden rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-4 shadow-sm sm:p-5"
            >
              <h2 className="mb-3 text-xl font-bold text-stone-950 dark:text-white">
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
                          ? "bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 font-bold shadow-md shadow-amber-500/25"
                          : "bg-stone-50 dark:bg-slate-900/80 text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800"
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
            className="order-2 min-w-0 w-full max-w-full overflow-hidden rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-4 shadow-sm sm:p-6 lg:order-1"
          >

            {/* Header */}

            <div className="mb-5 flex min-w-0 items-center justify-between gap-3">
              <h2 className="min-w-0 truncate text-xl font-bold text-stone-950 dark:text-white">
                Recent Activity
              </h2>

              <Link
                to="/profile"
                className="shrink-0 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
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
                    <div className="h-5 w-5 shrink-0 animate-pulse rounded-full bg-stone-200 dark:bg-slate-800" />

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="h-4 w-32 max-w-full animate-pulse rounded bg-stone-200 dark:bg-slate-800" />

                      <div className="h-4 w-full max-w-md animate-pulse rounded bg-stone-200 dark:bg-slate-800" />

                      <div className="h-3 w-16 animate-pulse rounded bg-stone-100 dark:bg-slate-800" />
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

                          <p className="min-w-0 break-words text-sm font-medium leading-snug text-stone-700 dark:text-slate-300 sm:text-base">
                            {activityLabel}
                          </p>


                          {/* Problem Title */}

                          {item?.problem?.title &&
                            problemId ? (
                            <Link
                              to={`/problems/${problemId}`}
                              className="mt-1 block w-full max-w-full break-words text-sm font-medium leading-5 text-amber-600 dark:text-amber-400 hover:underline sm:text-base"
                            >
                              {item.problem.title}
                            </Link>
                          ) : item?.title ? (
                            <p className="mt-1 w-full max-w-full break-words text-sm leading-5 text-amber-600 dark:text-amber-400 sm:text-base">
                              {item.title}
                            </p>
                          ) : null}


                          {/* Time */}

                          <p className="mt-1 text-xs text-stone-400 dark:text-slate-500">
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
                  className="mx-auto text-stone-300 dark:text-slate-600"
                />

                <p className="mt-2 text-sm font-medium text-stone-600 dark:text-slate-400">
                  No recent activity
                </p>

                <p className="mt-1 text-xs text-stone-400 dark:text-slate-500">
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
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  MessageSquare,
  Heart,
  ArrowUp,
  CheckCircle2,
  Inbox,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useNotifications } from "./hooks/useNotifications";

const ICONS = {
  solution_added: {
    icon: MessageSquare,
    color: "text-amber-500",
  },

  problem_liked: {
    icon: Heart,
    color: "text-rose-700 dark:text-rose-400",
  },

  solution_upvoted: {
    icon: ArrowUp,
    color: "text-amber-500",
  },

  solution_accepted: {
    icon: CheckCircle2,
    color: "text-emerald-500",
  },
};

const getNotificationText = (notification) => {
  const senderName =
    notification.sender?.username ||
    notification.sender?.name ||
    "Someone";

  switch (notification.type) {
    case "solution_added":
      return {
        who: senderName,
        text: "added a solution to your problem",
      };

    case "problem_liked":
      return {
        who: senderName,
        text: "liked your problem",
      };

    case "solution_upvoted":
      return {
        who: senderName,
        text: "upvoted your solution",
      };

    case "solution_accepted":
      return {
        who: senderName,
        text: "accepted your solution",
      };

    default:
      return {
        who: senderName,
        text: "sent you a notification",
      };
  }
};

const getNotificationDetail = (notification) => {
  return (
    notification.problem?.title ||
    "View problem"
  );
};

const getTimeAgo = (date) => {
  if (!date) return "Recently";

  const now = new Date();
  const created = new Date(date);

  const seconds = Math.floor(
    (now - created) / 1000
  );

  if (seconds < 60) {
    return "Just now";
  }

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

  return created.toLocaleDateString();
};

const getGroup = (date) => {
  if (!date) return "Older";

  const now = new Date();
  const created = new Date(date);

  const nowDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const createdDate = new Date(
    created.getFullYear(),
    created.getMonth(),
    created.getDate()
  );

  const diffDays = Math.floor(
    (nowDate - createdDate) /
      (1000 * 60 * 60 * 24)
  );

  if (diffDays === 0) {
    return "Today";
  }

  if (diffDays === 1) {
    return "Yesterday";
  }

  return "Older";
};

export default function Notifications() {
  const navigate = useNavigate();

  const {
    notifications,
    unreadCount,
    isLoading,
    isError,
    markAsRead,
    markAllAsRead,
    isMarkingAllAsRead,
  } = useNotifications();

  const groups = [
    "Today",
    "Yesterday",
    "Older",
  ];

  const handleNotificationClick = (notification) => {
    // Mark notification as read
    if (!notification.isRead) {
      markAsRead(notification._id);
    }

    // Navigate to related problem
    if (notification.problem?._id) {
      navigate(
        `/problems/${notification.problem._id}`
      );
    }
  };

  return (
    <>
      <Helmet>
        <title>Notifications — DevTackle</title>
      </Helmet>

      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="mb-1 flex items-center justify-between">
          <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-stone-950 dark:text-white">
            <Bell size={22} className="text-amber-500" />

            Notifications

            {!isLoading && unreadCount > 0 && (
              <span className="inline-grid h-5 min-w-5 place-items-center rounded-full bg-rose-700 px-1 text-xs font-bold text-white">
                {unreadCount}
              </span>
            )}
          </h1>

          {!isLoading && unreadCount > 0 && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => markAllAsRead()}
              disabled={isMarkingAllAsRead}
              className="text-sm font-bold text-amber-800 dark:text-amber-400 hover:text-amber-500 disabled:opacity-50"
            >
              {isMarkingAllAsRead
                ? "Marking..."
                : "Mark all read"}
            </motion.button>
          )}
        </div>

        <p className="mb-6 text-sm text-stone-500 dark:text-slate-400">
          {isLoading
            ? "Loading your notifications..."
            : isError
              ? "Unable to load notifications"
              : `${unreadCount} unread`}
        </p>

        {/* LOADING */}
        {isLoading && (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-20 animate-pulse rounded-2xl bg-stone-200 dark:bg-slate-800"
              />
            ))}
          </div>
        )}

        {/* ERROR */}
        {isError && (
          <div className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/30 p-6 text-center">
            <p className="font-medium text-rose-700 dark:text-rose-400">
              Failed to load notifications.
            </p>
          </div>
        )}

        {/* EMPTY */}
        {!isLoading &&
          !isError &&
          notifications.length === 0 && (
            <div className="rounded-3xl border border-dashed border-stone-300 dark:border-slate-800 bg-white/95 dark:bg-[#0f1420]/95 p-12 text-center">
              <Inbox
                size={40}
                className="mx-auto text-stone-300 dark:text-slate-600"
              />

              <h2 className="mt-4 text-lg font-bold text-stone-950 dark:text-white">
                No notifications yet
              </h2>

              <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">
                You'll see activity related to your
                problems and solutions here.
              </p>
            </div>
          )}

        {/* NOTIFICATIONS */}
        {!isLoading &&
          !isError &&
          notifications.length > 0 &&
          groups.map((group) => {
            const groupItems = notifications.filter(
              (item) =>
                getGroup(item.createdAt) === group
            );

            if (!groupItems.length) {
              return null;
            }

            return (
              <div
                key={group}
                className="mb-6"
              >
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                  {group}
                </p>

                <div className="space-y-2">
                  <AnimatePresence
                    initial={false}
                  >
                    {groupItems.map(
                      (notification) => {
                        const iconConfig =
                          ICONS[
                            notification.type
                          ] || ICONS.solution_added;

                        const Icon =
                          iconConfig.icon;

                        const message =
                          getNotificationText(
                            notification
                          );

                        return (
                          <motion.button
                            key={notification._id}
                            layout
                            initial={{
                              opacity: 0,
                              y: 12,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            whileTap={{
                              scale: 0.99,
                            }}
                            onClick={() =>
                              handleNotificationClick(
                                notification
                              )
                            }
                            className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                              !notification.isRead
                                ? "border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/15"
                                : "border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 hover:bg-stone-50 dark:hover:bg-slate-800/60"
                            }`}
                          >
                            <span
                              className={`mt-0.5 shrink-0 ${iconConfig.color}`}
                            >
                              <Icon size={16} />
                            </span>

                            <div className="min-w-0 flex-1">
                              <p className="text-sm text-stone-800 dark:text-slate-200">
                                <span className="font-semibold text-stone-950 dark:text-white">
                                  {message.who}
                                </span>{" "}
                                {message.text}
                              </p>

                              <p className="truncate text-sm font-semibold text-amber-800 dark:text-amber-400">
                                {getNotificationDetail(
                                  notification
                                )}
                              </p>

                              <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
                                {getTimeAgo(
                                  notification.createdAt
                                )}
                              </p>
                            </div>

                            {!notification.isRead && (
                              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50" />
                            )}
                          </motion.button>
                        );
                      }
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
      </div>
    </>
  );
}
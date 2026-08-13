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
    color: "text-indigo-500",
  },

  problem_liked: {
    icon: Heart,
    color: "text-rose-500",
  },

  solution_upvoted: {
    icon: ArrowUp,
    color: "text-indigo-500",
  },

  solution_accepted: {
    icon: CheckCircle2,
    color: "text-emerald-500",
  },
};

const getNotificationText = (notification) => {
  const senderName =
    notification.sender?.name || "Someone";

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
        <title>Notifications — DevSolve</title>
      </Helmet>

      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="mb-1 flex items-center justify-between">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <Bell size={20} />

            Notifications

            {unreadCount > 0 && (
              <span className="inline-grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-xs font-medium text-white">
                {unreadCount}
              </span>
            )}
          </h1>

          {unreadCount > 0 && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => markAllAsRead()}
              disabled={isMarkingAllAsRead}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700 disabled:opacity-50"
            >
              {isMarkingAllAsRead
                ? "Marking..."
                : "Mark all read"}
            </motion.button>
          )}
        </div>

        <p className="mb-6 text-sm text-slate-500">
          {unreadCount} unread
        </p>

        {/* LOADING */}
        {isLoading && (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-20 animate-pulse rounded-xl bg-white"
              />
            ))}
          </div>
        )}

        {/* ERROR */}
        {isError && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
            <p className="font-medium text-rose-700">
              Failed to load notifications.
            </p>
          </div>
        )}

        {/* EMPTY */}
        {!isLoading &&
          !isError &&
          notifications.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <Inbox
                size={40}
                className="mx-auto text-slate-300"
              />

              <h2 className="mt-4 text-lg font-bold text-slate-900">
                No notifications yet
              </h2>

              <p className="mt-2 text-sm text-slate-500">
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
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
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
                            className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                              !notification.isRead
                                ? "border-indigo-100 bg-indigo-50/60 hover:bg-indigo-50"
                                : "border-slate-200/70 bg-white hover:bg-slate-50"
                            }`}
                          >
                            <span
                              className={`mt-0.5 shrink-0 ${iconConfig.color}`}
                            >
                              <Icon size={16} />
                            </span>

                            <div className="min-w-0 flex-1">
                              <p className="text-sm text-slate-800">
                                <span className="font-medium">
                                  {message.who}
                                </span>{" "}
                                {message.text}
                              </p>

                              <p className="truncate text-sm text-indigo-600">
                                {getNotificationDetail(
                                  notification
                                )}
                              </p>

                              <p className="mt-0.5 text-xs text-slate-400">
                                {getTimeAgo(
                                  notification.createdAt
                                )}
                              </p>
                            </div>

                            {!notification.isRead && (
                              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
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
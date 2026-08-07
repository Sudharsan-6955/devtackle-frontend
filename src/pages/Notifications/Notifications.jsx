import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, MessageSquare, Heart, ArrowUp, CheckCircle2 } from "lucide-react";
import { NOTIFICATION_ITEMS } from "../../constants/notifications";

const ICONS = {
  solution: { icon: MessageSquare, color: "text-indigo-500" },
  like: { icon: Heart, color: "text-rose-500" },
  upvote: { icon: ArrowUp, color: "text-slate-400" },
  accepted: { icon: CheckCircle2, color: "text-emerald-500" },
};

export default function Notifications() {
  const [items, setItems] = useState(NOTIFICATION_ITEMS);
  const unreadCount = items.filter((i) => i.unread).length;
  const groups = ["Today", "Yesterday", "Older"];

  const markAllRead = () => setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
  const markOneRead = (id) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, unread: false } : i)));

  return (
    <>
      <Helmet><title>Notifications — DevSolve</title></Helmet>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex items-center justify-between mb-1">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <Bell size={20} />
            Notifications
            {unreadCount > 0 && (
              <span className="inline-grid min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-xs font-medium text-white h-5">
                {unreadCount}
              </span>
            )}
          </h1>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={markAllRead}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            Mark all read
          </motion.button>
        </div>
        <p className="text-sm text-slate-500 mb-6">{unreadCount} unread</p>

        {groups.map((group) => {
          const groupItems = items.filter((i) => i.group === group);
          if (!groupItems.length) return null;
          return (
            <div key={group} className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">{group}</p>
              <div className="space-y-2">
                <AnimatePresence initial={false}>
                  {groupItems.map((item) => {
                    const { icon: Icon, color } = ICONS[item.type];
                    return (
                      <motion.button
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => markOneRead(item.id)}
                        className={`w-full text-left flex items-start gap-3 rounded-xl px-4 py-3 border transition-colors ${
                          item.unread
                            ? "bg-indigo-50/60 border-indigo-100 hover:bg-indigo-50"
                            : "bg-white border-slate-200/70 hover:bg-slate-50"
                        }`}
                      >
                        <span className={`mt-0.5 shrink-0 ${color}`}>
                          <Icon size={16} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm text-slate-800">
                            <span className="font-medium">{item.who}</span> {item.text}
                          </p>
                          <p className="text-sm text-indigo-600 truncate">{item.detail}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{item.time}</p>
                        </div>
                        {item.unread && <span className="mt-1.5 w-2 h-2 rounded-full bg-indigo-500 shrink-0" />}
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
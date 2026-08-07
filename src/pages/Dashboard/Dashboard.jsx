import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getMeApi } from "../../api/user.api";
import {
  FileText, MessageSquare, Bookmark, Bell,
  Plus, Compass, User, Trophy, Heart, CheckCircle2, ArrowUp,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
const STATS = [
  { icon: FileText, value: 12, label: "Problems Posted", tint: "bg-indigo-50 text-indigo-600" },
  { icon: MessageSquare, value: 34, label: "Solutions Given", tint: "bg-cyan-50 text-cyan-600" },
  { icon: Bookmark, value: 8, label: "Bookmarks", tint: "bg-amber-50 text-amber-600" },
  { icon: Bell, value: 3, label: "Notifications", tint: "bg-rose-50 text-rose-600" },
];

const ACTIVITY = [
  { icon: MessageSquare, color: "text-indigo-500", who: "David Park", action: "submitted a solution to your", target: "React Query", suffix: "problem", time: "2h ago" },
  { icon: Heart, color: "text-rose-500", who: "Elena Volkov", action: "liked your problem about", target: "cache invalidation", suffix: "", time: "5h ago" },
  { icon: CheckCircle2, color: "text-emerald-500", who: null, action: "Your solution was accepted by", target: "Marcus Kim", suffix: "on the DB problem", time: "1d ago" },
  { icon: ArrowUp, color: "text-slate-400", who: "Tom Williams", action: "upvoted your solution on", target: "PostgreSQL pooling", suffix: "", time: "3d ago" },
];

const QUICK_ACTIONS = [
  { to: "/problems/new", label: "Create Problem", icon: Plus, primary: true },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { to: "/profile", label: "My Profile", icon: User },
];

export default function Dashboard() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "there";
  const [apiUser, setApiUser] = useState(null);
  return (
    <>
      <Helmet><title>Dashboard — DevSolve</title></Helmet>

      <div className="mx-auto max-w-7xl space-y-8 py-2 sm:py-4 lg:py-6 px-4 sm:px-6 lg:px-8">
        {/* Greeting banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[28px] bg-linear-to-r from-indigo-600 via-violet-600 to-cyan-400 px-6 py-6 text-white shadow-lg shadow-indigo-200/50 sm:px-8 sm:py-8"
        >
          <p className="flex items-center gap-1.5 text-sm font-medium text-white/85">Good morning <span>👋</span></p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Welcome back, {firstName}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/85 sm:text-base">
            You have {STATS[3].value} unread notifications and 3 new solutions on your problems.
          </p>
        </motion.div>

        {/* Stat cards - staggered mount animation */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {STATS.map(({ icon: Icon, value, label, tint }) => (
            <motion.div
              key={label}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className={`mb-3 inline-grid h-10 w-10 place-items-center rounded-full ${tint}`}>
                <Icon size={17} />
              </span>
              <p className="text-3xl font-bold text-slate-950">{value}</p>
              <p className="mt-1 text-sm font-medium text-slate-500">{label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Content grid */}
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          {/* Recent activity - scroll-driven reveal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm"
          >
            <h2 className="mb-4 text-xl font-bold text-slate-950">Recent Activity</h2>
            <ul className="space-y-4">
              {ACTIVITY.map((a, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="flex gap-3"
                >
                  <span className={`mt-0.5 shrink-0 ${a.color}`}>
                    <a.icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-base leading-snug text-slate-700">
                      {a.who && <span className="font-medium text-slate-900">{a.who} </span>}
                      {a.action}{" "}
                      <span className="cursor-pointer font-semibold text-indigo-600 hover:underline">{a.target}</span>{" "}
                      {a.suffix}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{a.time}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Quick actions + reputation */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-sm"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">Quick Actions</h2>

              <div className="space-y-2">
                {QUICK_ACTIONS.map(({ to, label, icon: Icon, primary }) => (
                  <Link key={to} to={to}>
                    <motion.div
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className={`my-2 flex items-center gap-2.5 rounded-2xl px-3 py-3 text-sm font-semibold transition-colors ${primary
                        ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                        }`}
                    >
                      <Icon size={15} />
                      {label}
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
            <button
              onClick={async () => {
                await Promise.all([
                  getMeApi(),
                  getMeApi(),
                  getMeApi(),
                  getMeApi(),
                  getMeApi(),
                ]);

                console.log("Queue Test Success");
              }}
            >
              Queue Test
            </button>
            {apiUser && (
              <div className="mt-4 rounded-xl bg-green-100 p-4">
                <p>API Success ✅</p>
                <p>Name: {apiUser.name}</p>
                <p>Email: {apiUser.email}</p>
              </div>
            )}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-3xl border border-indigo-100 bg-linear-to-br from-indigo-50 to-cyan-50 p-5"
            >
              <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                <Trophy size={14} className="text-amber-500" /> Reputation
              </p>
              <p className="mt-1 text-3xl font-bold text-indigo-700">1,240</p>
              <p className="mb-3 text-sm text-slate-500">Top 5% this month</p>
              <div className="h-1.5 rounded-full bg-white/70 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "82%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-linear-to-r from-indigo-500 to-cyan-400"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
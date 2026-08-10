import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { Globe, Code2, Briefcase, GraduationCap, Heart, MessageSquare, ArrowUp, CheckCircle2, Plus, Pencil } from "lucide-react";

const STATS = [
  { value: 12, label: "Problems" },
  { value: 34, label: "Solutions" },
  { value: 8, label: "Accepted" },
  { value: 23, label: "Bookmarks" },
  { value: 156, label: "Likes" },
  { value: 89, label: "Upvotes" },
];

const TABS = ["Problems", "Solutions", "Bookmarks", "Activity"];

const PROBLEMS = [
  { category: "Frontend", categoryTint: "bg-indigo-50 text-indigo-600", status: "Open", statusTint: "bg-slate-100 text-slate-500", title: "React Query cache invalidation not working after mutation", time: "2h ago", likes: 42, comments: 7 },
  { category: "Database", categoryTint: "bg-emerald-50 text-emerald-600", status: "solved", statusTint: "bg-emerald-50 text-emerald-600", title: "PostgreSQL connection pooling with Prisma causing timeout errors", time: "5h ago", likes: 31, comments: 4 },
  { category: "DevOps", categoryTint: "bg-cyan-50 text-cyan-600", status: "Open", statusTint: "bg-slate-100 text-slate-500", title: "Docker container memory leak in Node.js microservice", time: "1d ago", likes: 58, comments: 12 },
];

const SOLUTIONS = [
  { time: "1h ago", accepted: true, upvotes: 34, text: "The issue is likely your queryKey strings don't match exactly. In TanStack Query v5, invalidateQueries requires a match by default. Try using `exact: false`:" },
  { time: "45m ago", accepted: false, upvotes: 18, text: "Use the `onSuccess` callback in your mutation options. This fires after the mutation resolves:" },
  { time: "30m ago", accepted: false, upvotes: 8, text: "Check that your entire app is wrapped in a single QueryClientProvider. If you accidentally instantiate QueryClient multiple times, mutations and queries end up using different client instances." },
];

const ACTIVITY = [
  { icon: Plus, color: "bg-indigo-50 text-indigo-500", title: "Created Problem", detail: "React Query cache invalidation not working", time: "2h ago" },
  { icon: MessageSquare, color: "bg-cyan-50 text-cyan-500", title: "Submitted Solution", detail: "PostgreSQL connection pooling with Prisma", time: "1d ago" },
  { icon: CheckCircle2, color: "bg-emerald-50 text-emerald-500", title: "Accepted Solution", detail: "David Park solved your React Query problem", time: "3d ago" },
  { icon: Heart, color: "bg-rose-50 text-rose-500", title: "Liked Problem", detail: "Docker container memory leak in Node.js", time: "5d ago" },
  { icon: ArrowUp, color: "bg-amber-50 text-amber-500", title: "Upvoted Solution", detail: "JWT refresh token rotation solution", time: "1w ago" },
];

function ProblemCard({ p, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ y: -2 }}
      className="rounded-xl bg-white border border-slate-200/70 p-4 hover:shadow-md transition-shadow"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${p.categoryTint}`}>{p.category}</span>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${p.statusTint}`}>{p.status}</span>
      </div>
      <p className="text-sm font-medium text-indigo-700 hover:underline cursor-pointer">{p.title}</p>
      <div className="flex items-center justify-between mt-2">
        <p className="text-xs text-slate-400">{p.time}</p>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1"><Heart size={12} /> {p.likes}</span>
          <span className="flex items-center gap-1"><MessageSquare size={12} /> {p.comments}</span>
        </div>
      </div>
    </motion.div>
  );
}

function SolutionCard({ s, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="rounded-xl bg-white border border-slate-200/70 p-4"
    >
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs text-slate-400">{s.time}</p>
        <div className="flex items-center gap-3">
          {s.accepted && (
            <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
              <CheckCircle2 size={13} /> Accepted
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <ArrowUp size={12} /> {s.upvotes}
          </span>
        </div>
      </div>
      <p className="text-sm text-slate-700 leading-relaxed">{s.text}</p>
    </motion.div>
  );
}

export default function Profile() {
  const [tab, setTab] = useState("Problems");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <Helmet><title>Sarah Chen — DevSolve</title></Helmet>

      <div className="max-w-3xl mx-auto">
        <div className="rounded-2xl bg-white border border-slate-200/70 overflow-hidden shadow-sm">
          <div className="h-24 sm:h-28 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-400" />
          <div className="px-6 pb-6">
            <div className="flex items-start justify-between -mt-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 border-4 border-white grid place-items-center text-white font-semibold text-lg shadow-sm">
                SC
              </div>
              <div className="mt-10 flex items-center gap-3">
                <motion.div whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/profile/edit"
                    className="flex items-center gap-1.5 text-sm font-medium text-slate-600 border border-slate-200 rounded-full px-4 py-1.5 hover:bg-slate-50 transition-colors"
                  >
                    <Pencil size={13} /> Edit Profile
                  </Link>
                </motion.div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm font-medium text-rose-600 border border-rose-100 rounded-full px-4 py-1.5 hover:bg-rose-50 transition-colors"
                >
                  Logout
                </motion.button>
              </div>
            </div>

            <h1 className="mt-3 text-xl font-semibold text-slate-900">Sarah Chen</h1>
            <p className="text-sm text-slate-400">@sarahchen</p>
            <p className="mt-2 text-sm text-slate-600 max-w-lg leading-relaxed">
              Senior Frontend Engineer passionate about React, TypeScript, and developer tooling. Building great UIs one component at a time. 🚀
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <a href="#" className="flex items-center gap-1.5 hover:text-indigo-600"><Globe size={14} /> sarahchen.dev</a>
              <a href="#" className="flex items-center gap-1.5 hover:text-indigo-600"><Code2 size={14} /> github.com/sarahchen</a>
              <a href="#" className="flex items-center gap-1.5 hover:text-indigo-600"><Briefcase size={14} /> linkedin.com/in/sarahchen</a>              
              <span className="flex items-center gap-1.5"><GraduationCap size={14} /> MIT</span>
            </div>

            <div className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-2">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-xl bg-slate-50 py-2.5 text-center">
                  <p className="text-base font-semibold text-slate-900">{s.value}</p>
                  <p className="text-xs text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs with sliding active indicator */}
          <div className="relative flex gap-1 px-6 border-t border-slate-100">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative px-3 py-3 text-sm font-medium transition-colors ${tab === t ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
                  }`}
              >
                {t}
                {tab === t && (
                  <motion.span
                    layoutId="profile-tab-indicator"
                    className="absolute left-3 right-3 -bottom-px h-0.5 bg-indigo-600 rounded-full"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {tab === "Problems" && PROBLEMS.map((p, i) => <ProblemCard key={p.title} p={p} index={i} />)}
              {tab === "Solutions" && SOLUTIONS.map((s, i) => <SolutionCard key={s.text} s={s} index={i} />)}
              {tab === "Bookmarks" && PROBLEMS.slice(0, 2).map((p, i) => <ProblemCard key={p.title} p={p} index={i} />)}
              {tab === "Activity" && (
                <div className="rounded-xl bg-white border border-slate-200/70 p-4  space-y-4 ">
                  {ACTIVITY.map((a, i) => (
                    <motion.div
                      key={a.title + i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="flex items-center gap-3 py-1"
                    >
                      <span className={`grid place-items-center w-8 h-8 rounded-full shrink-0 ${a.color}`}>
                        <a.icon size={14} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-800">{a.title}</p>
                        <p className="text-xs text-slate-500">{a.detail}</p>
                      </div>
                      <p className="ml-auto text-xs text-slate-400 shrink-0">{a.time}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
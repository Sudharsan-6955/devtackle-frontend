import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  BellRing,
  Bookmark,
  ChartNoAxesColumnIncreasing,
  CircleDot,
  PenLine,
  Plus,
  Sparkles,
  Star,
  Users,
  UsersRound,
} from "lucide-react";

const members = ["SC", "DP", "EV"];
const stats = [
  { value: "10K+", label: "Problems Posted", color: "text-indigo-600" },
  { value: "5K+", label: "Solutions Shared", color: "text-sky-600" },
  { value: "2K+", label: "Accepted Solutions", color: "text-emerald-600" },
  { value: "25K+", label: "Members", color: "text-amber-600" },
];

const featureCards = [
  {
    title: "Problem Sharing",
    description: "Post technical challenges with full context, code snippets, and precise tags for targeted community help.",
    icon: PenLine,
    tint: "text-indigo-600 bg-indigo-100",
  },
  {
    title: "Community Solutions",
    description: "Receive practical solutions from experienced engineers and discover proven approaches faster.",
    icon: Users,
    tint: "text-sky-600 bg-sky-100",
  },
  {
    title: "Smart Notifications",
    description: "Stay informed when relevant answers arrive and never miss an update on your active problems.",
    icon: BellRing,
    tint: "text-emerald-600 bg-emerald-100",
  },
  {
    title: "Bookmarks",
    description: "Save useful threads and build a personal knowledge library for future implementation work.",
    icon: Bookmark,
    tint: "text-amber-600 bg-amber-100",
  },
];

const steps = [
  {
    count: "01",
    title: "Create a Problem",
    description: "Describe your challenge with tags, category, and a clear code context.",
    icon: Plus,
  },
  {
    count: "02",
    title: "Community Solves",
    description: "Engineers review, discuss, and submit practical solutions.",
    icon: UsersRound,
  },
  {
    count: "03",
    title: "Accept Best Answer",
    description: "Pick the strongest solution, close the loop, and share outcome.",
    icon: BadgeCheck,
  },
];

const testimonials = [
  {
    quote:
      "DevSolve saved me days of debugging. The fix arrived quickly and the explanation was production-ready.",
    author: "Aarya Patel",
    role: "Senior Frontend Engineer",
  },
  {
    quote:
      "The quality of solutions is outstanding. Every answer is practical and written by people who ship real systems.",
    author: "Zoe Thompson",
    role: "Backend Developer",
  },
  {
    quote:
      "I solved a blocker in under 2 hours. The community gave concise, high-signal guidance that worked immediately.",
    author: "Leon Miller",
    role: "Lead Mobile Engineer",
  },
];

const Home = () => {
  const reduceMotion = useReducedMotion();

  const entryTransition = {
    duration: 0.65,
    ease: [0.22, 1, 0.36, 1],
  };

  const floatingMotion = (duration, delay = 0) =>
    reduceMotion
      ? {}
      : {
          animate: {
            y: [0, -12, -4, -10, 0],
            x: [0, 2, -1, 1, 0],
            rotate: [0, 0.5, 0, -0.5, 0],
          },
          transition: {
            duration,
            delay,
            repeat: Infinity,
            ease: "linear",
          },
        };

  const staggerParent = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const riseIn = {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div className="bg-[#f7f9ff] text-slate-900">
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(88,101,242,0.16)_0%,_rgba(23,190,242,0.14)_35%,_rgba(255,255,255,0)_72%)] sm:h-[680px] sm:w-[680px]" />
          <div className="absolute right-8 top-20 h-44 w-44 rounded-full bg-cyan-200/25 blur-3xl sm:right-16 sm:top-24 sm:h-56 sm:w-56" />
          <div className="absolute left-8 top-44 h-44 w-44 rounded-full bg-violet-200/20 blur-3xl sm:left-20 sm:top-52 sm:h-52 sm:w-52" />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100vh-74px)] w-full max-w-7xl items-center justify-center px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <article className="w-full max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={entryTransition}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/70 px-4 py-2 text-xs font-semibold text-indigo-600 shadow-sm backdrop-blur-sm sm:px-5 sm:text-sm"
            >
              <Sparkles size={15} />
              <span>Community-powered problem solving</span>
            </motion.div>

            <motion.h1
              className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:mt-7 sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ ...entryTransition, delay: 0.08 }}
            >
              <span className="block">Turn Problems</span>
              <span className="block bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Into Solutions.
              </span>
            </motion.h1>

            <motion.p
              className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-relaxed text-slate-500 sm:mt-7 sm:text-lg md:text-xl md:leading-relaxed"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ ...entryTransition, delay: 0.14 }}
            >
              A community where developers collaborate to solve real-world technical challenges. Post your
              problem, get expert solutions, build your reputation.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
              variants={staggerParent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.45 }}
            >
              <motion.div variants={riseIn} className="w-full sm:w-auto">
                <Link
                  to="/register"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 text-base font-semibold text-white shadow-[0_14px_32px_rgba(79,70,229,0.35)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(79,70,229,0.45)] sm:h-14 sm:w-auto sm:min-w-56 sm:gap-3 sm:rounded-2xl sm:px-8 sm:text-lg"
                >
                  Get Started Free
                  <ArrowRight size={20} className="sm:h-6 sm:w-6" />
                </Link>
              </motion.div>

              <motion.div variants={riseIn} className="w-full sm:w-auto">
                <Link
                  to="/explore"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-base font-semibold text-slate-800 shadow-[0_8px_22px_rgba(15,23,42,0.09)] transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_14px_30px_rgba(15,23,42,0.12)] sm:h-14 sm:w-auto sm:min-w-56 sm:gap-3 sm:rounded-2xl sm:px-8 sm:text-lg"
                >
                  <CircleDot size={19} className="sm:h-6 sm:w-6" />
                  Explore Problems
                </Link>
              </motion.div>
            </motion.div>
          </article>

          <aside className="pointer-events-none absolute inset-0 hidden lg:block">
            <motion.div
              className="absolute left-0 top-16 w-[230px]"
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ ...entryTransition, delay: 0.05 }}
            >
              <motion.div
                className="rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.13)] backdrop-blur-md"
                {...floatingMotion(7.2)}
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CircleDot size={14} />
                  </span>
                  <h3 className="text-base font-bold text-slate-800">Solution Accepted!</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                  David Park solved your React Query problem in 3h
                </p>
                <div className="mt-4 flex items-center gap-2">
                  {members.map((member) => (
                    <span
                      key={member}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-600"
                    >
                      {member}
                    </span>
                  ))}
                  <span className="text-xs font-semibold text-slate-400">+12 more</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute right-0 top-24 w-[280px]"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ ...entryTransition, delay: 0.15 }}
            >
              <motion.div
                className="rounded-2xl bg-slate-950 p-5 text-slate-100 shadow-[0_22px_55px_rgba(2,6,23,0.5)]"
                {...floatingMotion(8.1, 0.6)}
              >
                <p className="text-xs text-slate-400">solution.ts</p>
                <pre className="mt-2 whitespace-pre-wrap text-base leading-relaxed">
                  <span className="text-emerald-400">// Found the fix!</span>
                  {"\n"}
                  <span className="text-cyan-400">const</span> fix = <span className="text-amber-300">await</span>{" "}
                  community.<span className="text-emerald-400">solve</span>()
                  {"\n"}
                  <span className="text-slate-500">// ✓ cache invalidated</span>
                </pre>
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute bottom-24 left-3 w-[205px]"
              initial={{ opacity: 0, y: 90 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ ...entryTransition, delay: 0.25 }}
            >
              <motion.div
                className="rounded-2xl border border-slate-200 bg-white/95 p-3.5 shadow-[0_16px_35px_rgba(15,23,42,0.14)] backdrop-blur-sm"
                {...floatingMotion(6.9, 0.8)}
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-500">
                    <ChartNoAxesColumnIncreasing size={15} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">+340 this week</p>
                    <p className="text-xs font-medium text-slate-400">new solutions posted</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute bottom-28 right-3 w-[275px]"
              initial={{ opacity: 0, y: 95 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ ...entryTransition, delay: 0.35 }}
            >
              <motion.div
                className="rounded-2xl border border-slate-200 bg-white/95 p-3.5 shadow-[0_16px_35px_rgba(15,23,42,0.14)] backdrop-blur-sm"
                {...floatingMotion(7.6, 1)}
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-500">
                    <Bell size={15} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">New solution on your problem</p>
                    <p className="text-xs font-medium text-slate-400">moments ago</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </aside>
        </div>
      </section>

      <section className="border-y border-slate-200/70 bg-white/80">
        <motion.div
          className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:grid-cols-4 sm:px-6 lg:px-8"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.55 }}
        >
          {stats.map((item) => (
            <motion.div key={item.label} variants={riseIn} className="text-center">
              <p className={`text-2xl font-extrabold sm:text-3xl ${item.color}`}>{item.value}</p>
              <p className="mt-1 text-xs font-semibold text-slate-500 sm:text-sm">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={entryTransition}
        >
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Everything you need to solve problems</h2>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            A complete platform built for developers who want practical answers from real engineers.
          </p>
        </motion.div>

        <motion.div
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                variants={riseIn}
                className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_10px_26px_rgba(15,23,42,0.06)] transition-transform duration-300 hover:-translate-y-1"
              >
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${card.tint}`}>
                  <Icon size={18} />
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{card.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </section>

      <section className="border-y border-slate-200/70 bg-white/70">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            className="mx-auto max-w-2xl text-center"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={entryTransition}
          >
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">How it works</h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              Three simple steps to solve any technical challenge.
            </p>
          </motion.div>

          <motion.div
            className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
          >
            <div className="pointer-events-none absolute left-1/2 top-[3.65rem] hidden h-px w-[67%] -translate-x-1/2 bg-indigo-200 md:block" />
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.article key={step.count} variants={riseIn} className="relative text-center">
                  <p className="text-7xl font-extrabold leading-none text-indigo-100">{step.count}</p>
                  <span className="-mt-4 mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-[0_12px_24px_rgba(79,70,229,0.35)]">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-slate-900">{step.title}</h3>
                  <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-slate-500">{step.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={entryTransition}
        >
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Loved by developers worldwide</h2>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Hear from engineers shipping production systems faster with DevSolve.
          </p>
        </motion.div>

        <motion.div
          className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {testimonials.map((item) => (
            <motion.article
              key={item.author}
              variants={riseIn}
              className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_10px_26px_rgba(15,23,42,0.06)]"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">&quot;{item.quote}&quot;</p>
              <div className="mt-4">
                <p className="text-sm font-bold text-slate-900">{item.author}</p>
                <p className="text-xs text-slate-500">{item.role}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="bg-gradient-to-r from-indigo-700 via-violet-600 to-indigo-700">
        <motion.div
          className="mx-auto w-full max-w-7xl px-4 py-16 text-center text-white sm:px-6 lg:px-8"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={entryTransition}
        >
          <h2 className="text-3xl font-extrabold sm:text-4xl">Ready to solve your next problem?</h2>
          <p className="mt-3 text-sm text-indigo-100 sm:text-base">Join 25,000+ developers building solutions together.</p>
          <Link
            to="/register"
            className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-indigo-700 shadow-lg transition hover:scale-[1.02]"
          >
            Get Started Free
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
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

import useHomeAnimations from "../Home/hook/useInViewAnimation";
import { useAuth } from "../../context/useAuth";

const members = ["SC", "DP", "EV"];

const stats = [
  {
    value: "10K+",
    label: "Problems Posted",
    color: "text-amber-500 dark:text-amber-400",
  },
  {
    value: "5K+",
    label: "Solutions Shared",
    color: "text-orange-500 dark:text-orange-400",
  },
  {
    value: "2K+",
    label: "Accepted Solutions",
    color: "text-emerald-500 dark:text-emerald-400",
  },
  {
    value: "25K+",
    label: "Members",
    color: "text-amber-500 dark:text-amber-400",
  },
];

const featureCards = [
  {
    title: "Problem Sharing",
    description:
      "Post technical challenges with full context, code snippets, and precise tags for targeted community help.",
    icon: PenLine,
    tint: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20",
  },
  {
    title: "Community Solutions",
    description:
      "Receive practical solutions from experienced engineers and discover proven approaches faster.",
    icon: Users,
    tint: "text-orange-600 dark:text-orange-400 bg-orange-500/10 border border-orange-500/20",
  },
  {
    title: "Smart Notifications",
    description:
      "Stay informed when relevant answers arrive and never miss an update on your active problems.",
    icon: BellRing,
    tint: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20",
  },
  {
    title: "Bookmarks",
    description:
      "Save useful threads and build a personal knowledge library for future implementation work.",
    icon: Bookmark,
    tint: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20",
  },
];

const steps = [
  {
    count: "01",
    title: "Create a Problem",
    description:
      "Describe your challenge with tags, category, and a clear code context.",
    icon: Plus,
  },
  {
    count: "02",
    title: "Community Solves",
    description:
      "Engineers review, discuss, and submit practical solutions.",
    icon: UsersRound,
  },
  {
    count: "03",
    title: "Accept Best Answer",
    description:
      "Pick the strongest solution, close the loop, and share outcome.",
    icon: BadgeCheck,
  },
];

const testimonials = [
  {
    quote:
      "DevTackle saved me days of debugging. The fix arrived quickly and the explanation was production-ready.",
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
  const homeRef = useHomeAnimations();
  const { user } = useAuth();

  return (
    <div
      ref={homeRef}
      className="home-page bg-[#fbfbfa] dark:bg-[#090b11] text-stone-900 dark:text-slate-100 transition-colors duration-300"
    >
      <Helmet>
        <title>DevTackle — Real-World Problem Solving Community for Developers</title>
        <meta
          name="description"
          content="DevTackle is a developer community platform to discover trending real-world coding problems, share verified solutions, track daily streaks, and build engineering authority."
        />
        <link rel="canonical" href="https://www.devtackle.in/" />
      </Helmet>

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[600px] w-full max-w-7xl -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(245,158,11,0.15),rgba(16,185,129,0.10),rgba(0,0,0,0))]" />

          <div className="absolute right-8 top-20 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl sm:right-16 sm:top-24 sm:h-64 sm:w-64" />

          <div className="absolute left-8 top-44 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl sm:left-20 sm:top-52 sm:h-64 sm:w-64" />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100vh-74px)] w-full max-w-7xl items-center justify-center px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <article className="w-full max-w-4xl text-center">
            {/* Badge */}
            <div
              data-home-animate
              className="home-fade-up inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 dark:bg-amber-500/15 px-4.5 py-2 text-xs font-semibold text-amber-700 dark:text-amber-400 shadow-sm backdrop-blur-md sm:px-5 sm:text-sm"
            >
              <Sparkles size={15} className="text-amber-500" />

              <span>
                Community-powered problem solving
              </span>
            </div>

            {/* Heading */}
            <h1
              data-home-animate
              className="home-fade-up home-delay-1 mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-stone-950 dark:text-white sm:mt-7 sm:text-5xl md:text-6xl lg:text-7xl"
            >
              <span className="block">
                Turn Problems
              </span>

              <span className="block solar-gradient-text">
                Into Solutions.
              </span>
            </h1>

            {/* Description */}
            <p
              data-home-animate
              className="home-fade-up home-delay-2 mx-auto mt-6 max-w-3xl text-pretty text-base leading-relaxed text-stone-600 dark:text-slate-400 sm:mt-7 sm:text-lg md:text-xl md:leading-relaxed"
            >
              A community where developers collaborate to solve real-world
              technical challenges. Post your problem, get expert solutions,
              build your reputation.
            </p>

            {/* CTA */}
            <div
              data-home-animate
              className="home-fade-up home-delay-3 mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
            >
              <Link
                to={user ? "/dashboard" : "/register"}
                className="home-stagger-item inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 text-base font-bold text-stone-950 solar-glow-sm transition-all duration-300 hover:-translate-y-0.5 hover:solar-glow-md active:scale-[0.98] sm:h-14 sm:w-auto sm:min-w-56 sm:text-lg"
              >
                {user ? "Open Dashboard" : "Get Started Free"}
                <ArrowRight
                  size={20}
                  className="sm:h-6 sm:w-6"
                />
              </Link>

              <Link
                to="/explore"
                className="home-stagger-item inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 px-6 text-base font-semibold text-stone-800 dark:text-slate-200 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400 hover:text-amber-500 active:scale-[0.98] sm:h-14 sm:w-auto sm:min-w-56 sm:text-lg"
              >
                <CircleDot
                  size={19}
                  className="sm:h-6 sm:w-6 text-amber-500"
                />
                Explore Problems
              </Link>
            </div>
          </article>

          {/* =================================================
              FLOATING HERO CARDS
          ================================================== */}

          <aside className="pointer-events-none absolute inset-0 hidden lg:block">
            {/* Card 1 */}
            <div
              data-home-animate
              className="home-card-enter home-delay-card-1 absolute left-0 top-16 w-[240px]"
            >
              <div className="animate-float-card home-float-1 rounded-2xl border border-emerald-500/20 bg-white/95 dark:bg-[#101522]/95 p-4.5 shadow-[0_20px_45px_-12px_rgba(16,185,129,0.15)] backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-600">
                    <CircleDot size={14} />
                  </span>

                  <p className="text-base font-bold text-stone-900 dark:text-white">
                    Solution Accepted!
                  </p>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-stone-500 dark:text-slate-400">
                  David Park solved your React Query problem in 3h
                </p>

                <div className="mt-4 flex items-center gap-2">
                  {members.map((member) => (
                    <span
                      key={member}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/10 text-[10px] font-bold text-amber-600 dark:text-amber-400"
                    >
                      {member}
                    </span>
                  ))}

                  <span className="text-xs font-semibold text-stone-400 dark:text-slate-500">
                    +12 more
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div
              data-home-animate
              className="home-card-enter home-delay-card-2 absolute right-0 top-24 w-[280px]"
            >
              <div className="animate-float-card home-float-2 rounded-2xl border border-stone-300/80 dark:border-slate-800/80 bg-stone-900/95 dark:bg-[#0a0f1d] p-5 text-slate-100 shadow-[0_25px_50px_-12px_rgba(2,6,23,0.18)] dark:shadow-[0_25px_50px_-12px_rgba(2,6,23,0.6)] backdrop-blur-md">
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>solution.ts</span>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                <pre className="mt-2.5 whitespace-pre-wrap font-mono text-sm leading-relaxed">
                  <span className="text-emerald-400">
                    // Found the fix!
                  </span>

                  {"\n"}

                  <span className="text-cyan-400">
                    const
                  </span>{" "}
                  fix ={" "}
                  <span className="text-amber-300">
                    await
                  </span>{" "}
                  community.
                  <span className="text-emerald-400">
                    solve
                  </span>
                  ()

                  {"\n"}

                  <span className="text-slate-500">
                    // ✓ cache invalidated
                  </span>
                </pre>
              </div>
            </div>

            {/* Card 3 */}
            <div
              data-home-animate
              className="home-card-enter home-delay-card-3 absolute bottom-24 left-3 w-[210px]"
            >
              <div className="animate-float-card home-float-3 rounded-2xl border border-amber-500/20 bg-white/95 dark:bg-[#101522]/95 p-3.5 shadow-[0_16px_35px_-10px_rgba(245,158,11,0.15)] backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-500">
                    <ChartNoAxesColumnIncreasing size={15} />
                  </span>

                  <div>
                    <p className="text-sm font-bold text-stone-900 dark:text-white">
                      +340 this week
                    </p>

                    <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                      new solutions posted
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div
              data-home-animate
              className="home-card-enter home-delay-card-4 absolute bottom-28 right-3 w-[275px]"
            >
              <div className="animate-float-card home-float-4 rounded-2xl border border-orange-500/20 bg-white/95 dark:bg-[#101522]/95 p-3.5 shadow-[0_16px_35px_-10px_rgba(234,88,12,0.15)] backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-500">
                    <Bell size={15} />
                  </span>

                  <div>
                    <p className="text-sm font-bold text-stone-900 dark:text-white">
                      New solution on your problem
                    </p>

                    <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                      moments ago
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* =====================================================
          STATS
      ====================================================== */}

      <section className="border-y border-stone-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-[#0c101a]/70 backdrop-blur-sm transition-colors duration-300">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:grid-cols-4 sm:px-6 lg:px-8">
          {stats.map((item, index) => (
            <div
              key={item.label}
              data-home-animate
              className={`home-stat-item home-stat-${index + 1} text-center`}
            >
              <p
                className={`text-2xl font-extrabold sm:text-3xl ${item.color}`}
              >
                {item.value}
              </p>

              <p className="mt-1 text-xs font-semibold text-stone-500 dark:text-slate-400 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          FEATURES
      ====================================================== */}

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div
          data-home-animate
          className="home-section-fade mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-extrabold text-stone-950 dark:text-white sm:text-4xl">
            Everything you need to solve problems
          </h2>

          <p className="mt-3 text-sm text-stone-500 dark:text-slate-400 sm:text-base">
            A complete platform built for developers who want practical
            answers from real engineers.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <article
                key={card.title}
                data-home-animate
                className={`home-card-reveal home-feature-${index + 1} rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0e131f] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 dark:hover:border-amber-500/30`}
              >
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${card.tint}`}
                >
                  <Icon size={18} />
                </span>

                <h3 className="mt-4 text-lg font-bold text-stone-900 dark:text-white">
                  {card.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-slate-400">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* =====================================================
          HOW IT WORKS
      ====================================================== */}

      <section className="border-y border-stone-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-[#0c101a]/70 backdrop-blur-sm transition-colors duration-300">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div
            data-home-animate
            className="home-section-fade mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-extrabold text-stone-950 dark:text-white sm:text-4xl">
              How it works
            </h2>

            <p className="mt-3 text-sm text-stone-500 dark:text-slate-400 sm:text-base">
              Three simple steps to solve any technical challenge.
            </p>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="pointer-events-none absolute left-1/2 top-[3.65rem] hidden h-px w-[67%] -translate-x-1/2 bg-amber-500/20 md:block" />

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.count}
                  data-home-animate
                  className={`home-step-reveal home-step-${index + 1} relative text-center`}
                >
                  <p className="text-7xl font-extrabold leading-none text-amber-500/15 dark:text-amber-400/15">
                    {step.count}
                  </p>

                  <span className="-mt-4 mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 text-stone-950 font-bold shadow-[0_12px_24px_rgba(245,158,11,0.35)]">
                    <Icon size={20} />
                  </span>

                  <h3 className="mt-5 text-2xl font-bold text-stone-900 dark:text-white">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-stone-500 dark:text-slate-400">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          TESTIMONIALS
      ====================================================== */}

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div
          data-home-animate
          className="home-section-fade mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-extrabold text-stone-950 dark:text-white sm:text-4xl">
            Loved by developers worldwide
          </h2>

          <p className="mt-3 text-sm text-stone-500 dark:text-slate-400 sm:text-base">
            Hear from engineers shipping production systems faster with
            DevTackle.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <article
              key={item.author}
              data-home-animate
              className={`home-testimonial-reveal home-testimonial-${
                index + 1
              } rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0e131f] p-5 shadow-sm`}
            >
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    size={14}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                &quot;{item.quote}&quot;
              </p>

              <div className="mt-4">
                <p className="text-sm font-bold text-stone-900 dark:text-white">
                  {item.author}
                </p>

                <p className="text-xs text-stone-500 dark:text-slate-400">
                  {item.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ====================================================== */}

      <section className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700">
        <div
          data-home-animate
          className="home-cta-fade mx-auto w-full max-w-7xl px-4 py-16 text-center text-white sm:px-6 lg:px-8"
        >
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to solve your next problem?
          </h2>

          <p className="mt-3 text-sm text-amber-100 sm:text-base">
            {user
              ? "Pick up where you left off and keep your streak alive."
              : "Join 25,000+ developers building solutions together."}
          </p>

          <Link
            to={user ? "/dashboard" : "/register"}
            className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-amber-600 shadow-xl transition-all duration-200 hover:scale-[1.03] hover:shadow-2xl"
          >
            {user ? "Go to Dashboard" : "Get Started Free"}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
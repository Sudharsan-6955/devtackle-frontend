import { Link } from "react-router-dom";
import {
  Sparkles,
  TrendingUp,
  Users,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import AnimatedCounter from "../../../components/common/AnimatedCounter";

const stats = [
  {
    title: "Problems",
    value: "12.4K+",
    target: 12.4,
    suffix: "K+",
    decimals: 1,
    icon: TrendingUp,
    change: "+14% active",
    badgeBorder: "border-amber-500/30",
    badgeBg: "bg-amber-500/10",
    badgeText: "text-amber-500 dark:text-amber-400",
    glowColor: "rgba(245, 158, 11, 0.15)",
  },
  {
    title: "Developers",
    value: "8.9K+",
    target: 8.9,
    suffix: "K+",
    decimals: 1,
    icon: Users,
    change: "+22% joined",
    badgeBorder: "border-orange-500/30",
    badgeBg: "bg-orange-500/10",
    badgeText: "text-orange-500 dark:text-orange-400",
    glowColor: "rgba(249, 115, 22, 0.15)",
  },
  {
    title: "Solved",
    value: "9.1K+",
    target: 9.1,
    suffix: "K+",
    decimals: 1,
    icon: CheckCircle2,
    change: "92% rate",
    badgeBorder: "border-emerald-500/30",
    badgeBg: "bg-emerald-500/10",
    badgeText: "text-emerald-500 dark:text-emerald-400",
    glowColor: "rgba(16, 185, 129, 0.15)",
  },
];

const Hero = () => {
  const handleScrollToProblems = () => {
    const searchSection = document.getElementById("explore-search-section");
    if (searchSection) {
      searchSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-stone-200/60 dark:border-slate-800/60 bg-gradient-to-b from-stone-100/80 via-amber-50/20 to-[#fbfbfa] dark:from-[#080a0f] dark:via-[#0c101c] dark:to-[#090b11] transition-colors duration-300">
      {/* Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.12),transparent_45%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.1),transparent_45%)]" />
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 sm:py-16 md:py-20">
          {/* Hero Content */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400 backdrop-blur-md sm:px-4 sm:py-1.5 sm:text-sm">
              <Sparkles size={16} className="text-amber-500" />
              Community Driven Learning
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-stone-950 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Explore{" "}
              <span className="block bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent">
                Developer Problems
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-slate-300 sm:text-base md:text-lg">
              Discover real-world software engineering challenges, share your expertise, collaborate with developers, and build your reputation in the DevTackle community.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
              <button
                type="button"
                onClick={handleScrollToProblems}
                className="rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3 text-sm sm:text-base font-bold text-stone-950 shadow-md shadow-amber-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/35 active:scale-[0.98] cursor-pointer"
              >
                Browse Problems
              </button>

              <Link
                to="/problems/new"
                className="rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 px-6 py-3 text-sm sm:text-base font-bold text-stone-800 dark:text-white shadow-sm backdrop-blur-md transition-all duration-200 hover:border-amber-500/50 hover:text-amber-500 active:scale-[0.98]"
              >
                + Post a Problem
              </Link>
            </div>
          </div>

          {/* Stats Section with Professional Count Animation & Responsive Mobile Layout */}
          <div className="mt-10 sm:mt-14 md:mt-16 grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-6">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-3 sm:p-5 md:p-6 shadow-sm backdrop-blur transition-all duration-300 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10 hover:-translate-y-1"
                >
                  {/* Subtle Corner Ambient Spotlight */}
                  <div
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 sm:h-32 sm:w-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: item.glowColor }}
                  />

                  {/* Header Row: Title & Floating Icon Badge */}
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-wider text-stone-500 dark:text-slate-400 truncate">
                      {item.title}
                    </p>

                    <div
                      className={`flex h-7 w-7 sm:h-9 sm:w-9 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border ${item.badgeBorder} ${item.badgeBg} ${item.badgeText} shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                    </div>
                  </div>

                  {/* Dynamic Animated Value */}
                  <div className="mt-1 sm:mt-2 md:mt-3">
                    <h2 className="text-lg sm:text-2xl md:text-4xl font-black tracking-tight text-stone-950 dark:text-white">
                      <AnimatedCounter
                        value={item.value}
                        target={item.target}
                        suffix={item.suffix}
                        decimals={item.decimals}
                      />
                    </h2>
                  </div>

                  {/* Micro Trend Indicator */}
                  <div className="mt-1 sm:mt-2 flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-emerald-600 dark:text-emerald-400 truncate">
                    <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                    <span>{item.change}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
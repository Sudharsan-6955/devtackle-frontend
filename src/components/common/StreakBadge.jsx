import { Link } from "react-router-dom";
import { Flame } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/useAuth";
import { getMyStreakApi } from "../../api/user.api";

const StreakBadge = ({ className = "" }) => {
  const { user } = useAuth();

  const { data: streakResponse } = useQuery({
    queryKey: ["user-streak"],
    queryFn: getMyStreakApi,
    enabled: Boolean(user),
    staleTime: 1000 * 60 * 5,
  });

  if (!user) return null;

  const streakData = streakResponse?.data;
  const currentStreak =
    streakData?.currentStreak ?? user?.streak?.currentStreak ?? 0;
  const isActiveToday = Boolean(streakData?.isActiveToday);

  return (
    <Link
      to="/dashboard"
      title={
        isActiveToday
          ? `🔥 ${currentStreak} Day Streak! Active today.`
          : `🔥 ${currentStreak} Day Streak. Like, post, solve, bookmark or read solutions to keep it burning!`
      }
      aria-label={`Current Streak: ${currentStreak} days`}
      className={`group relative inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold transition-all duration-200 active:scale-95 ${
        isActiveToday
          ? "border-amber-500/40 bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-amber-500/15 text-amber-600 dark:text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.2)] hover:border-amber-500/60"
          : "border-stone-200 dark:border-slate-800 bg-stone-100/80 dark:bg-slate-800/60 text-stone-600 dark:text-slate-400 hover:border-amber-400/50 hover:text-amber-500"
      } ${className}`}
    >
      {/* Animated Glowing Flame */}
      <Flame
        size={16}
        className={`shrink-0 transition-transform duration-300 group-hover:scale-125 ${
          isActiveToday
            ? "fill-amber-500 text-orange-500 animate-pulse"
            : "text-amber-500/70"
        }`}
      />

      <span className="tracking-tight">{currentStreak}</span>

      {/* Hover Tooltip */}
      <div className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0c101a]/95 px-3 py-1.5 text-[11px] font-semibold text-stone-800 dark:text-slate-200 opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover:opacity-100">
        <p className="flex items-center gap-1">
          <span>🔥 {currentStreak} Day Streak</span>
          {isActiveToday && (
            <span className="text-emerald-500 dark:text-emerald-400">
              • Active Today
            </span>
          )}
        </p>
      </div>
    </Link>
  );
};

export default StreakBadge;
import { Link } from "react-router-dom";
import { SearchX, Plus, RotateCcw } from "lucide-react";

const EmptyState = ({ onReset }) => {
  return (
    <div
      className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 dark:border-slate-800 bg-white/95 dark:bg-[#0f1420]/95 px-6 py-16 text-center shadow-sm"
    >
      {/* Icon */}
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 shadow-inner">
        <SearchX size={38} />
      </div>

      {/* Heading */}
      <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold text-stone-950 dark:text-white">
        No Problems Found
      </h2>

      {/* Description */}
      <p className="mt-3 max-w-md text-base leading-relaxed text-stone-500 dark:text-slate-400">
        Couldn&apos;t find any questions or discussions matching your criteria. Be the first to ask the community or adjust your search.
      </p>

      {/* Meaningful Actions */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <Link
          to="/problems/new"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3 text-sm sm:text-base font-bold text-stone-950 shadow-md shadow-amber-500/25 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/35 active:scale-[0.98]"
        >
          <Plus size={18} />
          Post New Problem
        </Link>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900 px-5 py-3 text-sm sm:text-base font-semibold text-stone-700 dark:text-slate-300 transition hover:border-amber-500/50 hover:text-amber-500 active:scale-[0.98]"
          >
            <RotateCcw size={16} />
            Clear All Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
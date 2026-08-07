import { motion } from "framer-motion";
import { SearchX, RefreshCw } from "lucide-react";

const EmptyState = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
      className="mt-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center shadow-sm"
    >
      {/* Icon */}

      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-indigo-100">

        <SearchX
          size={42}
          className="text-indigo-600"
        />

      </div>

      {/* Heading */}

      <h2 className="mt-8 text-3xl font-bold text-slate-900">

        No Problems Found

      </h2>

      {/* Description */}

      <p className="mt-4 max-w-xl text-lg leading-8 text-slate-500">

        We couldn't find any problems matching your search
        or selected filters.

        Try changing your keywords or removing some filters.

      </p>

      {/* Actions */}

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

        <button
          onClick={() => window.location.reload()}
          className="
          inline-flex
          items-center
          gap-2
          rounded-xl
          bg-gradient-to-r
          from-indigo-600
          to-violet-600
          px-6
          py-3
          font-semibold
          text-white
          transition
          hover:scale-105
          hover:shadow-xl
          "
        >
          <RefreshCw size={18} />

          Reset Filters

        </button>

      </div>

    </motion.div>
  );
};

export default EmptyState;
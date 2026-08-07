import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const generatePages = () => {
    const pages = [];

    if (totalPages <= 7) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    pages.push(1);

    if (currentPage > 3) {
      pages.push("left-ellipsis");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push("right-ellipsis");
    }

    pages.push(totalPages);

    return pages;
  };

  const pages = generatePages();

  return (
    <nav
      className="flex flex-col items-center gap-5"
      aria-label="Pagination"
    >
      {/* Results */}

      <p className="text-sm text-slate-500">

        Page

        <span className="mx-2 font-bold text-indigo-600">
          {currentPage}
        </span>

        of

        <span className="ml-2 font-bold text-slate-800">
          {totalPages}
        </span>

      </p>

      {/* Pagination */}

      <div className="flex flex-wrap items-center justify-center gap-2">

        {/* Previous */}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: .95 }}
          disabled={currentPage === 1}
          onClick={() =>
            onPageChange(currentPage - 1)
          }
          className={`flex h-11 w-11 items-center justify-center rounded-xl border transition

          ${
            currentPage === 1
              ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-300"
              : "border-slate-200 bg-white text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600"
          }

          `}
        >
          <ChevronLeft size={18} />
        </motion.button>

        {/* Pages */}

        {pages.map((page, index) => {
          if (
            page === "left-ellipsis" ||
            page === "right-ellipsis"
          ) {
            return (
              <span
                key={index}
                className="flex h-11 w-11 items-center justify-center text-slate-400"
              >
                <MoreHorizontal size={18} />
              </span>
            );
          }

          const active = page === currentPage;

          return (
            <motion.button
              key={page}
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: .94,
              }}
              onClick={() =>
                onPageChange(page)
              }
              className={`h-11 w-11 rounded-xl text-sm font-semibold transition

              ${
                active
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600"
              }

              `}
            >
              {page}
            </motion.button>
          );
        })}

        {/* Next */}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: .95 }}
          disabled={currentPage === totalPages}
          onClick={() =>
            onPageChange(currentPage + 1)
          }
          className={`flex h-11 w-11 items-center justify-center rounded-xl border transition

          ${
            currentPage === totalPages
              ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-300"
              : "border-slate-200 bg-white text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-600"
          }

          `}
        >
          <ChevronRight size={18} />
        </motion.button>

      </div>

      {/* Mobile Indicator */}

      <div className="sm:hidden">

        <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">

          {currentPage} / {totalPages}

        </div>

      </div>

    </nav>
  );
};

export default Pagination;
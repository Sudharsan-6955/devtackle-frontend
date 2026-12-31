import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Lock,
} from "lucide-react";

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  isGuest = false,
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
    const end = Math.min(
      totalPages - 1,
      currentPage + 1
    );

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
      <div className="flex flex-col items-center gap-1">
        <p className="text-sm text-stone-500 dark:text-slate-400">
          Page
          <span className="mx-2 font-bold text-amber-700 dark:text-amber-400">
            {currentPage}
          </span>
          of
          <span className="ml-2 font-bold text-stone-800 dark:text-white">
            {totalPages}
          </span>
        </p>

        {isGuest && totalPages > 1 && (
          <span className="text-xs font-medium text-amber-700 dark:text-amber-400/90">
            Sign in to unlock all pages
          </span>
        )}
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {/* Previous */}
        <button
          type="button"
          disabled={currentPage === 1}
          aria-label="Previous page"
          title="Previous page"
          onClick={() =>
            onPageChange(currentPage - 1)
          }
          className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-150 active:scale-95 ${
            currentPage === 1
              ? "cursor-not-allowed border-stone-200 dark:border-slate-800 bg-stone-100 dark:bg-slate-900/50 text-stone-300 dark:text-slate-700"
              : "border-stone-200 dark:border-slate-800 bg-white dark:bg-[#0f1420] text-stone-700 dark:text-slate-300 hover:scale-105 hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-500 cursor-pointer"
          }`}
        >
          <ChevronLeft size={18} />
        </button>

        {/* Pages */}
        {pages.map((page, index) => {
          if (
            page === "left-ellipsis" ||
            page === "right-ellipsis"
          ) {
            return (
              <span
                key={index}
                className="flex h-11 w-11 items-center justify-center text-stone-400 dark:text-slate-600"
              >
                <MoreHorizontal size={18} />
              </span>
            );
          }

          const active = page === currentPage;

          return (
            <button
              type="button"
              key={page}
              onClick={() => onPageChange(page)}
              title={
                isGuest && page !== 1
                  ? `Sign in to unlock page ${page}`
                  : `Page ${page}`
              }
              aria-current={
                active ? "page" : undefined
              }
              className={`relative h-11 w-11 rounded-xl text-sm font-bold transition-all duration-150 active:scale-95 cursor-pointer ${
                active
                  ? "bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 shadow-md shadow-amber-500/25"
                  : "border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#0f1420] text-stone-700 dark:text-slate-300 hover:scale-105 hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-500"
              }`}
            >
              {page}
              {isGuest && page !== 1 && (
                <Lock
                  size={10}
                  className="absolute top-1.5 right-1.5 text-amber-500/80"
                />
              )}
            </button>
          );
        })}

        {/* Next */}
        <button
          type="button"
          disabled={currentPage === totalPages}
          aria-label={isGuest ? "Sign in to view next page" : "Next page"}
          onClick={() =>
            onPageChange(currentPage + 1)
          }
          title={isGuest ? "Sign in to view next page" : "Next page"}
          className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-150 active:scale-95 ${
            currentPage === totalPages
              ? "cursor-not-allowed border-stone-200 dark:border-slate-800 bg-stone-100 dark:bg-slate-900/50 text-stone-300 dark:text-slate-700"
              : "border-stone-200 dark:border-slate-800 bg-white dark:bg-[#0f1420] text-stone-700 dark:text-slate-300 hover:scale-105 hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-500 cursor-pointer"
          }`}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Mobile Indicator */}

      <div className="sm:hidden">
        <div className="rounded-full bg-stone-100 dark:bg-slate-800 px-4 py-2 text-sm font-medium text-stone-600 dark:text-slate-300">
          {currentPage} / {totalPages}
        </div>
      </div>
    </nav>
  );
};

export default Pagination;
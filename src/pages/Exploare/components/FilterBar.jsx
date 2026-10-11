import {
  Search,
  X,
  ChevronDown,
  ArrowUpDown,
  RotateCcw,
  Sparkles,
  Code2,
  GraduationCap,
  HeartPulse,
  Briefcase,
  Leaf,
  Users,
  Layers,
} from "lucide-react";

const categories = [
  { id: "All", label: "All Topics", icon: Sparkles },
  { id: "technology", label: "Technology", icon: Code2 },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "health", label: "Health", icon: HeartPulse },
  { id: "career", label: "Career", icon: Briefcase },
  { id: "environment", label: "Environment", icon: Leaf },
  { id: "social", label: "Social", icon: Users },
  { id: "other", label: "Other", icon: Layers },
];

const statusOptions = [
  { id: "All", label: "All Status" },
  { id: "Open", label: "Open Only" },
  { id: "solved", label: "Solved Only" },
];

const sortOptions = [
  { id: "Newest", label: "Newest First" },
  { id: "Most Votes", label: "Most Votes" },
  { id: "Most Active", label: "Most Active" },
  { id: "Most Viewed", label: "Most Viewed" },
];

const FilterBar = ({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  sortBy,
  onSortChange,
}) => {
  const isFiltered =
    (search && search.trim() !== "") ||
    category !== "All" ||
    status !== "All" ||
    sortBy !== "Newest";

  const handleReset = () => {
    onSearchChange("");
    onCategoryChange("All");
    onStatusChange("All");
    onSortChange("Newest");
  };

  return (
    <div className="w-full rounded-[28px] border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-3.5 sm:p-5 shadow-sm backdrop-blur-xl transition-all duration-300">
      {/* Top Controls: Search Input + Status Filter + Sort Filter */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 dark:text-slate-500"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search problems by title, tags, tech..."
            className="h-11 sm:h-12 w-full rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/80 pl-10 pr-9 text-sm sm:text-base text-stone-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 outline-none transition duration-200 focus:border-amber-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-amber-500/15"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-stone-400 hover:text-stone-600 dark:text-slate-500 dark:hover:text-slate-300 transition cursor-pointer"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Dropdowns Container */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Status Dropdown */}
          <div className="relative flex-1 sm:flex-initial sm:min-w-[130px]">
            <select
              id="status-filter"
              aria-label="Filter by Status"
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="h-11 sm:h-12 w-full appearance-none rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/80 pl-3.5 pr-8 text-xs sm:text-sm font-semibold text-stone-700 dark:text-slate-200 outline-none transition duration-200 hover:border-amber-400/50 focus:border-amber-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-amber-500/15 cursor-pointer"
            >
              {statusOptions.map((opt) => (
                <option
                  key={opt.id}
                  value={opt.id}
                  className="bg-white dark:bg-slate-900 text-stone-900 dark:text-slate-100 py-1"
                >
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 dark:text-slate-500"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative flex-1 sm:flex-initial sm:min-w-[145px]">
            <select
              id="sort-filter"
              aria-label="Sort problems by"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="h-11 sm:h-12 w-full appearance-none rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/80 pl-8 pr-8 text-xs sm:text-sm font-semibold text-stone-700 dark:text-slate-200 outline-none transition duration-200 hover:border-amber-400/50 focus:border-amber-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-amber-500/15 cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option
                  key={opt.id}
                  value={opt.id}
                  className="bg-white dark:bg-slate-900 text-stone-900 dark:text-slate-100 py-1"
                >
                  {opt.label}
                </option>
              ))}
            </select>
            <ArrowUpDown
              size={14}
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400 dark:text-slate-500"
            />
            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 dark:text-slate-500"
            />
          </div>

          {/* Reset Filters */}
          {isFiltered && (
            <button
              type="button"
              onClick={handleReset}
              title="Reset all filters"
              className="inline-flex h-11 sm:h-12 items-center gap-1.5 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/60 dark:bg-rose-950/20 px-3 text-xs font-semibold text-rose-600 dark:text-rose-400 transition hover:bg-rose-100 dark:hover:bg-rose-950/40 shrink-0 cursor-pointer"
            >
              <RotateCcw size={13} />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Bottom Row: Topic Navigation Pills */}
      <div className="mt-3 sm:mt-4 border-t border-stone-200/60 dark:border-slate-800/60 pt-3 sm:pt-3.5">
        <div className="flex items-center justify-between gap-2 mb-2 sm:hidden px-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 dark:text-slate-500">
            Browse by Topic
          </span>
          <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            {categories.find((c) => (category === "All" ? c.id === "All" : c.id.toLowerCase() === category.toLowerCase()))?.label}
          </span>
        </div>

        {/* Scrollable Chips Carousel */}
        <div className="relative">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none]">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive =
                category.toLowerCase() === cat.id.toLowerCase() ||
                (cat.id === "All" && category === "All");

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`inline-flex items-center gap-1.5 sm:gap-2 shrink-0 rounded-2xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 font-bold shadow-md shadow-amber-500/25 ring-2 ring-amber-500/20"
                      : "border border-stone-200/80 dark:border-slate-800/80 bg-stone-50/70 dark:bg-slate-900/70 text-stone-600 dark:text-slate-300 hover:border-amber-500/40 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon
                    size={14}
                    className={
                      isActive
                        ? "text-stone-950"
                        : "text-amber-500 dark:text-amber-400"
                    }
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
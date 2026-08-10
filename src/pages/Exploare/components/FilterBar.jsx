import { Filter, ChevronDown } from "lucide-react";

const categories = [
    "All",
    "education",
    "technology",
    "health",
    "career",
    "environment",
    "social",
    "other",
];

const statusOptions = [
    "All",
    "Open",
    "solved",
];

const sortOptions = [
    "Newest",
    "Most Votes",
    "Most Active",
    "Most Viewed",
];

const FilterBar = ({
    category,
    status,
    sortBy,
    onCategoryChange,
    onStatusChange,
    onSortChange,
}) => {
    return (
        <div className="w-full rounded-[28px] border border-slate-200 bg-white/95 p-4 shadow-sm backdrop-blur sm:p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <Filter size={16} className="text-indigo-600" />
                Filters
            </div>

            <div className="mt-4 flex flex-wrap gap-2 lg:hidden">
                {categories.map((item) => (
                    <button
                        key={item}
                        onClick={() => onCategoryChange(item)}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${category === item ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <div className="mt-4 hidden gap-3 lg:grid lg:grid-cols-3">
                <div className="relative">
                    <select
                        value={category}
                        onChange={(e) => onCategoryChange(e.target.value)}
                        className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none transition hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    >
                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />

                </div>
                <div className="relative">
                    <select
                        value={status}
                        onChange={(e) => onStatusChange(e.target.value)}
                        className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none transition hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    >
                        {statusOptions.map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>

                <div className="relative">
                    <select
                        value={sortBy}
                        onChange={(e) => onSortChange(e.target.value)}
                        className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none transition hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    >
                        {sortOptions.map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:hidden">
                <div className="relative">
                    <select
                        value={status}
                        onChange={(e) => onStatusChange(e.target.value)}
                        className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none transition hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    >
                        {statusOptions.map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>

                <div className="relative">
                    <select
                        value={sortBy}
                        onChange={(e) => onSortChange(e.target.value)}
                        className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none transition hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    >
                        {sortOptions.map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>
            </div>

        </div>
    );
};

export default FilterBar;
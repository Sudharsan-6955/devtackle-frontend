import { ChevronDown } from "lucide-react";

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

const selectClass =
    "w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none transition hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100";

const FilterSelect = ({
    id,
    label,
    value,
    options,
    onChange,
}) => {
    return (
        <div className="relative">
            <label htmlFor={id} className="sr-only">
                {label}
            </label>

            <select
                id={id}
                name={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={selectClass}
            >
                {options.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <ChevronDown
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
        </div>
    );
};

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

            {/* Header */}

            {/* <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <Filter
                    size={16}
                    aria-hidden="true"
                    className="text-indigo-600"
                />

                <span>Filters</span>
            </div> */}

            {/* Mobile Category Buttons */}

            <div className="mt-4 flex flex-wrap gap-2 lg:hidden">
                {categories.map((item) => {
                    const isActive = category === item;

                    return (
                        <button
                            key={item}
                            type="button"
                            onClick={() => onCategoryChange(item)}
                            aria-pressed={isActive}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                                isActive
                                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                        >
                            {item}
                        </button>
                    );
                })}
            </div>

            {/* Desktop Filters */}

            <div className="p-2 hidden gap-3 lg:grid lg:grid-cols-3">

                <FilterSelect
                    id="category-filter"
                    label="Category"
                    value={category}
                    options={categories}
                    onChange={onCategoryChange}
                />

                <FilterSelect
                    id="status-filter"
                    label="Problem status"
                    value={status}
                    options={statusOptions}
                    onChange={onStatusChange}
                />

                <FilterSelect
                    id="sort-filter"
                    label="Sort problems"
                    value={sortBy}
                    options={sortOptions}
                    onChange={onSortChange}
                />

            </div>

            {/* Mobile Status + Sort */}

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:hidden">

                <FilterSelect
                    id="mobile-status-filter"
                    label="Problem status"
                    value={status}
                    options={statusOptions}
                    onChange={onStatusChange}
                />

                <FilterSelect
                    id="mobile-sort-filter"
                    label="Sort problems"
                    value={sortBy}
                    options={sortOptions}
                    onChange={onSortChange}
                />

            </div>

        </div>
    );
};

export default FilterBar;
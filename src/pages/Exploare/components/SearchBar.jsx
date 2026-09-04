import { Search } from "lucide-react";

const SearchBar = ({
  value,
  onChange,
}) => {
  return (
    <div className="relative w-full">

      <Search
        size={20}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title, tags, technologies..."
        className="h-14 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 pl-14 pr-5 text-base text-stone-900 dark:text-slate-100 outline-none transition duration-200 focus:border-amber-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-amber-500/15 sm:h-16 sm:text-lg lg:h-[68px]"
      />

      
    </div>
  );
};

export default SearchBar;
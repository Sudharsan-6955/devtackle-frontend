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
        className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-14 pr-5 text-base outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:h-16 sm:text-lg lg:h-[68px]"
      />

      
    </div>
  );
};

export default SearchBar;
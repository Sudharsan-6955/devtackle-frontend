// import { motion } from "framer-motion";
// import { Bookmark, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Heart, MessageSquare, Search } from "lucide-react";

// const filters = {
//   categories: ["All", "Frontend", "Backend", "DevOps", "Database", "Security"],
//   status: ["All", "Open", "Solved"],
//   sort: ["Newest", "Most Active", "Most Votes"],
// };

// const exploreProblems = [
//   {
//     id: 1,
//     author: "Omar Hassan",
//     initials: "OH",
//     posted: "4d ago",
//     state: "Open",
//     title: "Kubernetes HPA not triggering with custom Prometheus metrics",
//     excerpt: "HPA configured with custom Prometheus metrics via KEDA. The scaler doesn't trigger even when metrics spike.",
//     category: "DevOps",
//     tags: ["kubernetes", "keda", "hpa"],
//     likes: 45,
//     comments: 6,
//     highlight: false,
//   },
//   {
//     id: 2,
//     author: "Jamie Liu",
//     initials: "JL",
//     posted: "3d ago",
//     state: "Open",
//     title: "Next.js 14 App Router — streaming SSR with nested Suspense",
//     excerpt: "Trying to implement streaming SSR with nested Suspense boundaries in Next.js 14. The page shows hydration mismatch.",
//     category: "Frontend",
//     tags: ["nextjs", "react", "ssr"],
//     likes: 74,
//     comments: 9,
//     highlight: true,
//   },
//   {
//     id: 3,
//     author: "Alex Rodriguez",
//     initials: "AR",
//     posted: "2d ago",
//     state: "Solved",
//     title: "JWT refresh token rotation with Redis — race condition",
//     excerpt: "Implementing JWT refresh token rotation. Under concurrent requests, two simultaneous refresh attempts invalidate sessions.",
//     category: "Security",
//     tags: ["jwt", "redis", "authentication"],
//     likes: 89,
//     comments: 15,
//     highlight: false,
//   },
//   {
//     id: 4,
//     author: "Priya Sharma",
//     initials: "PS",
//     posted: "1d ago",
//     state: "Open",
//     title: "Docker container memory leak in Node.js microservice",
//     excerpt: "Our Node.js microservice running in Docker consumes increasing memory over 24–48 hours until restart.",
//     category: "DevOps",
//     tags: ["docker", "nodejs", "memory-leak"],
//     likes: 58,
//     comments: 12,
//     highlight: false,
//   },
//   {
//     id: 5,
//     author: "Marcus Kim",
//     initials: "MK",
//     posted: "5h ago",
//     state: "Solved",
//     title: "PostgreSQL connection pooling with Prisma causing timeout errors",
//     excerpt: "Running a Next.js app on Vercel with Prisma and PostgreSQL. Getting intermittent connection timeouts in production.",
//     category: "Database",
//     tags: ["postgresql", "prisma", "connection-pool"],
//     likes: 31,
//     comments: 4,
//     highlight: true,
//   },
//   {
//     id: 6,
//     author: "Sarah Chen",
//     initials: "SC",
//     posted: "2h ago",
//     state: "Open",
//     title: "React Query cache invalidation not working after mutation",
//     excerpt: "I'm using TanStack Query v5 with a REST API. After calling a mutation that creates a new resource, the list query stays stale.",
//     category: "Frontend",
//     tags: ["react", "tanstack-query", "cache"],
//     likes: 42,
//     comments: 7,
//     highlight: false,
//   },
// ];

// const cardVariant = {
//   hidden: { opacity: 0, y: 24 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
//   },
// };

// const Explore = () => {
//   return (
//     <section className="bg-[#f3f6ff] py-10">
//       <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
//         <header>
//           <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Explore Problems</h1>
//           <p className="mt-3 text-lg text-slate-500 sm:text-xl">
//             Browse and discover technical challenges from the community.
//           </p>
//         </header>

//         <div className="mt-8 flex flex-col gap-3 xl:flex-row">
//           <label className="relative block flex-1">
//             <Search className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-slate-400" />
//             <input
//               type="text"
//               placeholder="Search problems, tags..."
//               className="h-14 w-full rounded-full border border-slate-200 bg-white pl-16 pr-5 text-lg text-slate-700 outline-none ring-indigo-200 transition focus:ring-2 sm:h-16 sm:text-xl"
//             />
//           </label>

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:w-[560px]">
//             <label className="relative">
//               <select className="h-14 w-full appearance-none rounded-full border border-slate-200 bg-white px-6 text-lg text-slate-800 outline-none ring-indigo-200 transition focus:ring-2 sm:h-16 sm:text-xl">
//                 {filters.categories.map((item) => (
//                   <option key={item}>{item}</option>
//                 ))}
//               </select>
//               <ChevronDown className="pointer-events-none absolute right-6 top-1/2 h-6 w-6 -translate-y-1/2 text-slate-500" />
//             </label>

//             <label className="relative">
//               <select className="h-14 w-full appearance-none rounded-full border border-slate-200 bg-white px-6 text-lg text-slate-800 outline-none ring-indigo-200 transition focus:ring-2 sm:h-16 sm:text-xl">
//                 {filters.status.map((item) => (
//                   <option key={item}>{item}</option>
//                 ))}
//               </select>
//               <ChevronDown className="pointer-events-none absolute right-6 top-1/2 h-6 w-6 -translate-y-1/2 text-slate-500" />
//             </label>

//             <label className="relative">
//               <select className="h-14 w-full appearance-none rounded-full border border-slate-200 bg-white px-6 text-lg text-slate-800 outline-none ring-indigo-200 transition focus:ring-2 sm:h-16 sm:text-xl">
//                 {filters.sort.map((item) => (
//                   <option key={item}>{item}</option>
//                 ))}
//               </select>
//               <ChevronDown className="pointer-events-none absolute right-6 top-1/2 h-6 w-6 -translate-y-1/2 text-slate-500" />
//             </label>
//           </div>
//         </div>

//         <p className="mt-8 text-xl text-slate-500 sm:text-2xl">
//           <span className="font-bold text-slate-900">{exploreProblems.length}</span> problems found
//         </p>

//         <motion.div
//           className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3"
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ staggerChildren: 0.1 }}
//         >
//           {exploreProblems.map((problem) => (
//             <motion.article
//               key={problem.id}
//               variants={cardVariant}
//               className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_14px_36px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,23,42,0.1)]"
//             >
//               <div className="flex items-start justify-between gap-3">
//                 <div className="flex gap-4">
//                   <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-700">
//                     {problem.initials}
//                   </span>
//                   <div>
//                     <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">{problem.author}</h3>
//                     <p className="mt-1 flex items-center gap-2 text-lg text-slate-500 sm:text-2xl">
//                       <Clock3 size={20} />
//                       {problem.posted}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-4">
//                   <span
//                     className={`inline-flex items-center gap-1 rounded-full px-4 py-1 text-lg font-semibold sm:text-2xl ${
//                       problem.state === "Solved" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"
//                     }`}
//                   >
//                     {problem.state === "Solved" && <Check size={18} />}
//                     {problem.state}
//                   </span>
//                   <Bookmark size={24} className={problem.highlight ? "fill-indigo-600 text-indigo-600" : "text-slate-500"} />
//                 </div>
//               </div>

//               <h4 className={`mt-6 text-3xl font-bold leading-tight sm:text-4xl ${problem.highlight ? "text-indigo-600" : "text-slate-900"}`}>
//                 {problem.title}
//               </h4>

//               <p className="mt-4 text-lg leading-relaxed text-slate-500 sm:text-2xl">{problem.excerpt}</p>

//               <div className="mt-5 flex flex-wrap gap-2">
//                 <span
//                   className={`rounded-full px-4 py-1 text-sm font-semibold sm:text-xl ${
//                     problem.category === "Security"
//                       ? "bg-red-100 text-red-700"
//                       : problem.category === "DevOps"
//                         ? "bg-amber-100 text-amber-700"
//                         : problem.category === "Database"
//                           ? "bg-emerald-100 text-emerald-700"
//                           : "bg-indigo-100 text-indigo-700"
//                   }`}
//                 >
//                   {problem.category}
//                 </span>
//                 {problem.tags.map((tag) => (
//                   <span key={tag} className="rounded-full bg-slate-100 px-4 py-1 text-sm text-slate-600 sm:text-xl">
//                     #{tag}
//                   </span>
//                 ))}
//               </div>

//               <div className="mt-6 flex items-center justify-between">
//                 <div className="flex items-center gap-7 text-2xl text-slate-500 sm:text-3xl">
//                   <span className={`inline-flex items-center gap-2 ${problem.state === "Solved" ? "text-red-500" : ""}`}>
//                     <Heart size={30} className={problem.state === "Solved" ? "fill-red-500 text-red-500" : ""} />
//                     {problem.likes}
//                   </span>
//                   <span className="inline-flex items-center gap-2">
//                     <MessageSquare size={30} />
//                     {problem.comments}
//                   </span>
//                 </div>
//                 <button
//                   type="button"
//                   className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
//                   aria-label="Open problem"
//                 >
//                   <ChevronRight size={28} />
//                 </button>
//               </div>
//             </motion.article>
//           ))}
//         </motion.div>

//         <nav className="mt-10 flex items-center justify-center gap-2">
//           {["prev", "1", "2", "3", "...", "8", "next"].map((item) => {
//             if (item === "prev") {
//               return (
//                 <button
//                   key={item}
//                   type="button"
//                   className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500"
//                   aria-label="Previous page"
//                 >
//                   <ChevronLeft size={20} />
//                 </button>
//               );
//             }

//             if (item === "next") {
//               return (
//                 <button
//                   key={item}
//                   type="button"
//                   className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500"
//                   aria-label="Next page"
//                 >
//                   <ChevronRight size={20} />
//                 </button>
//               );
//             }

//             const active = item === "1";
//             return (
//               <button
//                 key={item}
//                 type="button"
//                 className={`h-12 min-w-12 rounded-full border border-slate-200 px-4 text-lg font-semibold ${
//                   active ? "bg-indigo-600 text-white" : "bg-white text-slate-500"
//                 }`}
//               >
//                 {item}
//               </button>
//             );
//           })}
//         </nav>
//       </div>
//     </section>
//   );
// };

// export default Explore;


import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import ProblemCard from "./components/ProblemCard";
import Pagination from "./components/Pagination";
import EmptyState from "./components/EmptyState";
import SkeletonCard from "./components/SkeletonCard";
import { Link } from "react-router-dom";

import { problems } from "./data";

const ITEMS_PER_PAGE = 6;

const Explore = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");
  const [page, setPage] = useState(1);
  const [loading] = useState(false);

  const filteredProblems = useMemo(() => {
    let data = [...problems];

    if (category !== "All") {
      data = data.filter((item) => item.category === category);
    }

    if (status !== "All") {
      data = data.filter((item) => item.status === status);
    }

    if (search.trim()) {
      const keyword = search.toLowerCase();

      data = data.filter((problem) => {
        return (
          problem.title.toLowerCase().includes(keyword) ||
          problem.description.toLowerCase().includes(keyword) ||
          problem.tags.join(" ").toLowerCase().includes(keyword) ||
          problem.author.name.toLowerCase().includes(keyword)
        );
      });
    }

    switch (sortBy) {
      case "Most Votes":
        data.sort((a, b) => b.votes - a.votes);
        break;

      case "Most Viewed":
        data.sort((a, b) => b.views - a.views);
        break;

      case "Most Active":
        data.sort((a, b) => b.comments - a.comments);
        break;

      default:
        data.sort((a, b) => b.id - a.id);
    }

    return data;
  }, [search, category, status, sortBy]);

  const totalPages = Math.ceil(filteredProblems.length / ITEMS_PER_PAGE);

  const paginatedData = filteredProblems.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50/40 to-white">

      <Hero />

      <section className="mx-auto max-w-7xl py-2  sm:py-4  lg:py-6 px-4 sm:px-6 lg:px-8">

        <div className="mt-8 lg:sticky lg:top-20 lg:z-40">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-start">

            {/* Search */}

            <div className="flex-[1.6] rounded-3xl border border-slate-200 bg-white/90 p-3 shadow-sm backdrop-blur lg:p-4">
              <SearchBar
                value={search}
                onChange={setSearch}
              />
            </div>

            {/* Filters */}

            <div className="flex-[1]">
              <FilterBar
                category={category}
                status={status}
                sortBy={sortBy}
                onCategoryChange={setCategory}
                onStatusChange={setStatus}
                onSortChange={setSortBy}
              />
            </div>

          </div>

        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">

              Community Problems

            </h2>

            <p className="mt-2 max-w-2xl text-base text-slate-500">

              Showing{" "}
              <span className="font-semibold text-indigo-600">
                {filteredProblems.length}
              </span>{" "}
              problems from developers around the world.

            </p>

          </div>

          <Link
            to="/problems/new"
            className="rounded-full bg-linear-to-r from-indigo-600 to-violet-600 px-6 py-3 font-semibold text-white transition hover:scale-105 hover:shadow-xl"
          >
            + Post Problem
          </Link>

        </div>

        {loading ? (

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}

          </div>

        ) : paginatedData.length === 0 ? (

          <EmptyState />

        ) : (

          <motion.div
            className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
          >

            {paginatedData.map((problem) => (

              <ProblemCard
                key={problem.id}
                problem={problem}
              />

            ))}

          </motion.div>

        )}

        {totalPages > 1 && (

          <div className="mt-14 pb-16">

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />

          </div>

        )}

      </section>

    </main>
  );
};

export default Explore;
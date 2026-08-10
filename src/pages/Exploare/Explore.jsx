import { useState } from "react";
import { motion } from "framer-motion";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import ProblemCard from "./components/ProblemCard";
import Pagination from "./components/Pagination";
import EmptyState from "./components/EmptyState";
import SkeletonCard from "./components/SkeletonCard";
import { Link } from "react-router-dom";
import { useProblems } from "../../hooks/useProblems";

const ITEMS_PER_PAGE = 6;

const Explore = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");
  const [page, setPage] = useState(1);

  const {
    data,
    isLoading,
    isError,
  } = useProblems({
    page,
    limit: ITEMS_PER_PAGE,

    search,

    category:
      category === "All"
        ? ""
        : category.toLowerCase(),

    status:
      status === "All"
        ? ""
        : status.toLowerCase(),

    sort:
      sortBy === "Newest"
        ? ""
        : sortBy === "Most Votes"
          ? "likes"
          : sortBy === "Most Active"
            ? "solutions"
            : "oldest",
  });

  if (isError) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-red-600">
          Failed to load problems
        </h2>
      </main>
    );
  }
  // const filteredProblems = useMemo(() => {
  //   let data = [...problems];

  //   if (category !== "All") {
  //     data = data.filter((item) => item.category === category);
  //   }

  //   if (status !== "All") {
  //     data = data.filter((item) => item.status === status);
  //   }

  //   if (search.trim()) {
  //     const keyword = search.toLowerCase();

  //     data = data.filter((problem) => {
  //       return (
  //         problem.title.toLowerCase().includes(keyword) ||
  //         problem.description.toLowerCase().includes(keyword) ||
  //         problem.tags.join(" ").toLowerCase().includes(keyword) ||
  //         problem.author.name.toLowerCase().includes(keyword)
  //       );
  //     });
  //   }

  //   switch (sortBy) {
  //     case "Most Votes":
  //       data.sort((a, b) => b.votes - a.votes);
  //       break;

  //     case "Most Viewed":
  //       data.sort((a, b) => b.views - a.views);
  //       break;

  //     case "Most Active":
  //       data.sort((a, b) => b.comments - a.comments);
  //       break;

  //     default:
  //       data.sort((a, b) => b.id - a.id);
  //   }

  //   return data;
  // }, [search, category, status, sortBy]);

  const problems = data?.data || [];

  const totalPages = data?.totalPages || 1;

  const totalItems = data?.totalItems || 0;

  // const paginatedData = filteredProblems.slice(
  //   (page - 1) * ITEMS_PER_PAGE,
  //   page * ITEMS_PER_PAGE
  // );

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
                {totalItems}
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

        {isLoading ? (

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}

          </div>

        ) : problems.length === 0 ? (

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

            {problems.map((problem) => (
              <ProblemCard
                key={problem._id}
                problem={problem}
              />
            ))
            }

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
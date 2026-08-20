import { useState } from "react";
import { Link } from "react-router-dom";

import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import ProblemCard from "./components/ProblemCard";
import Pagination from "./components/Pagination";
import EmptyState from "./components/EmptyState";
import SkeletonCard from "./components/SkeletonCard";

import { useProblems } from "../../hooks/useProblems";
import { useAuth } from "../../context/useAuth";

const ITEMS_PER_PAGE = 6;

const Explore = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");
  const [page, setPage] = useState(1);

  const { loading: authLoading } = useAuth();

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

    enabled: !authLoading,
  });

  if (isError) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <h2 className="text-2xl font-bold text-red-600">
          Failed to load problems
        </h2>
      </main>
    );
  }

  const problems = data?.data || [];
  const totalPages = data?.totalPages || 1;
  const totalItems = data?.totalItems || 0;

  const showSkeleton = authLoading || isLoading;

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50/40 to-white">
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-2 sm:px-6 sm:py-4 lg:px-8 lg:py-6">
        <div className="mt-8 lg:sticky lg:top-20 lg:z-40">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="flex-[1.6] rounded-3xl border border-slate-200 bg-white/90 p-3 shadow-sm backdrop-blur lg:p-4">
              <SearchBar
                value={search}
                onChange={setSearch}
              />
            </div>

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
            className="rounded-full bg-linear-to-r from-indigo-600 to-violet-600 px-6 py-3 font-semibold text-white transition duration-200 hover:scale-105 hover:shadow-xl"
          >
            + Post Problem
          </Link>
        </div>

        {showSkeleton ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: ITEMS_PER_PAGE }).map(
              (_, index) => (
                <SkeletonCard key={index} />
              )
            )}
          </div>
        ) : problems.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {problems.map((problem) => (
              <ProblemCard
                key={problem._id}
                problem={problem}
              />
            ))}
          </div>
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
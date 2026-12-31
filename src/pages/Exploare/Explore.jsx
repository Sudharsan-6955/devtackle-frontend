import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";

import Hero from "./components/Hero";
import FilterBar from "./components/FilterBar";
import ProblemCard from "./components/ProblemCard";
import Pagination from "./components/Pagination";
import EmptyState from "./components/EmptyState";
import SkeletonCard from "./components/SkeletonCard";

import { useProblems } from "../../hooks/useProblems";
import { useAuth } from "../../context/useAuth";

const ITEMS_PER_PAGE = 6;

const Explore = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");
  const [page, setPage] = useState(1);

  // Debounce the search query so typing does not fire a request per keystroke.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  const { user, loading: authLoading } = useAuth();

  const {
    data,
    isLoading,
    isError,
  } = useProblems({
    page,
    limit: ITEMS_PER_PAGE,

    search: debouncedSearch,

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

  const handlePageChange = (newPage) => {
    if (!user && newPage !== 1) {
      toast.error("Please sign in to view more problems");
      navigate("/login", { state: { from: location } });
      return;
    }

    setPage(newPage);
    const searchSection = document.getElementById("explore-search-section");
    if (searchSection) {
      searchSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  // If user logs out while on a page > 1, immediately reset to page 1
  useEffect(() => {
    if (!authLoading && !user && page > 1) {
      setPage(1);
    }
  }, [authLoading, user, page]);

  const handleSearchChange = (val) => {
    setSearch(val);
    setPage(1);
  };

  const handleCategoryChange = (val) => {
    setCategory(val);
    setPage(1);
  };

  const handleStatusChange = (val) => {
    setStatus(val);
    setPage(1);
  };

  const handleSortChange = (val) => {
    setSortBy(val);
    setPage(1);
  };

  const handleResetFilters = () => {
    setSearch("");
    setCategory("All");
    setStatus("All");
    setSortBy("Newest");
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] transition-colors duration-300">
      <Helmet>
        <title>Explore Real-World Coding Problems & Solutions — DevTackle</title>
        <meta
          name="description"
          content="Browse community-submitted real-world technical problems, inspect verified solutions, upvote strong answers, and learn how experienced engineers solve complex bugs."
        />
        <link rel="canonical" href="https://devtackle.in/explore" />
      </Helmet>

      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-2 sm:px-6 sm:py-4 lg:px-8 lg:py-6">
        <div id="explore-search-section" className="mt-8 lg:sticky lg:top-20 lg:z-40">
          <FilterBar
            search={search}
            onSearchChange={handleSearchChange}
            category={category}
            status={status}
            sortBy={sortBy}
            onCategoryChange={handleCategoryChange}
            onStatusChange={handleStatusChange}
            onSortChange={handleSortChange}
          />
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-stone-950 dark:text-white sm:text-4xl">
              Community Problems
            </h2>

            <p className="mt-2 max-w-2xl text-base text-stone-500 dark:text-slate-400">
              Showing{" "}
              <span className="font-bold text-amber-500 dark:text-amber-400">
                {totalItems}
              </span>{" "}
              problems from developers around the world.
            </p>
          </div>

          <Link
            to="/problems/new"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3 font-bold text-stone-950 solar-glow-sm transition-all duration-200 hover:-translate-y-0.5 hover:solar-glow-md active:scale-[0.98]"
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
          <EmptyState onReset={handleResetFilters} />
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
              onPageChange={handlePageChange}
              isGuest={!user}
            />
          </div>
        )}
      </section>
    </main>
  );
};

export default Explore;
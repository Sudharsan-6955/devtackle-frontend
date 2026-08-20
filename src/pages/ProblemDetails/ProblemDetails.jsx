import toast from "react-hot-toast";
import {
  ArrowLeft,
  ArrowUp,
  Bookmark,
  CheckCircle2,
  Clock3,
  Heart,
  MessageSquare,
  Send,
  Share2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getSolutionsApi,
  createSolutionApi,
  deleteSolutionApi,
  acceptSolutionApi,
} from "../../api/solutionsApi/solution.api";
import { useAuth } from "../../context/useAuth";
import { useBookmark } from "../Bookmarks/hooks/useBookmark";
// Problem APIs
import {
  getProblemApi,
} from "../../api/problemsApi/problem.api";




// Vote APIs
import {
  toggleProblemLikeApi,
  toggleSolutionUpvoteApi,
} from "../../api/votesApi/vote.api";





const getInitials = (name = "") => {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

const getTimeAgo = (date) => {
  if (!date) return "Recently";

  const now = new Date();
  const created = new Date(date);

  const seconds = Math.floor((now - created) / 1000);

  if (seconds < 60) {
    return "Just now";
  }

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 7) {
    return `${days}d ago`;
  }

  return created.toLocaleDateString();
};

/* =========================================================
   SOLUTION CARD
========================================================= */

function SolutionCard({
  solution,
  currentUserId,
  problemAuthorId,
  onUpvote,
  onAccept,
  onDelete,
}) {
  const isOwner =
    String(solution.author?._id || solution.author) ===
    String(currentUserId);

  const isProblemOwner =
    String(problemAuthorId) === String(currentUserId);

  const canAccept =
    isProblemOwner &&
    !isOwner &&
    !solution.isAccepted;



  return (
    <article

      className={`rounded-3xl border bg-white p-4 shadow-[0_18px_60px_rgba(15,23,42,0.05)] sm:p-6 ${solution.isAccepted
        ? "border-emerald-300 ring-1 ring-emerald-200"
        : "border-slate-200"
        }`}
    >
      {/* Accepted Badge */}

      {solution.isAccepted && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 sm:mb-5">
          <CheckCircle2 size={16} />
          Accepted Solution
        </div>
      )}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        {/* Author + Content */}

        <div className="flex items-start gap-3 sm:gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 sm:h-12 sm:w-12">
            {solution.author?.avatar?.url ? (
              <img
                src={solution.author.avatar.url}
                alt={solution.author.name}
                className="h-full w-full object-cover"
              />
            ) : (
              getInitials(solution.author?.name))}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h3 className="text-base font-bold text-slate-950 sm:text-lg">
                {solution.author?.name || "Unknown User"}
              </h3>

              <span className="flex items-center gap-1 text-xs text-slate-500 sm:text-sm">
                <Clock3 size={14} />
                {getTimeAgo(solution.createdAt)}
              </span>
            </div>

            <p className="mt-3 max-w-4xl whitespace-pre-wrap text-sm leading-6 text-slate-700 sm:mt-4 sm:text-base sm:leading-8">
              {solution.content}
            </p>
          </div>
        </div>

        {/* Actions */}

        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center lg:self-start">

          {/* UPVOTE */}

          <button
            type="button"
            onClick={() => onUpvote(solution)}
            disabled={isOwner}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${solution.upvoted
              ? "bg-indigo-600 text-white"
              : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
              } ${isOwner
                ? "cursor-not-allowed opacity-50"
                : ""
              }`}
          >
            <ArrowUp
              size={16}
              className={
                solution.upvoted
                  ? "text-white"
                  : "text-indigo-600"
              }
            />

            {solution.voteCount ?? 0}
          </button>

          {/* ACCEPT */}

          {isProblemOwner && (
            <button
              type="button"
              onClick={() => onAccept(solution)}
              disabled={!canAccept && !solution.isAccepted}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${solution.isAccepted
                ? "bg-emerald-100 text-emerald-700 hover:bg-rose-50 hover:text-rose-600"
                : canAccept
                  ? "bg-slate-100 text-slate-500 hover:bg-emerald-50 hover:text-emerald-700"
                  : "cursor-not-allowed bg-slate-100 text-slate-400"
                }`}
            >
              <CheckCircle2 size={16} />

              {solution.isAccepted ? "Accepted" : "Accept"}
            </button>
          )}

          {/* DELETE — ADD HERE */}

          {isOwner && !solution.isAccepted && (
            <button
              type="button"
              onClick={() => onDelete(solution)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
            >
              <Trash2 size={16} />
              Delete
            </button>
          )}

        </div>
      </div>
    </article>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

const ProblemDetails = () => {
  const { problemId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { user } = useAuth();
  const {
    toggleBookmarkAsync,
    isBookmarking,
  } = useBookmark();
  const [problem, setProblem] = useState(null);
  const [solutions, setSolutions] = useState([]);

  const [loadingProblem, setLoadingProblem] =
    useState(true);

  const [loadingSolutions, setLoadingSolutions] =
    useState(true);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [isLiking, setIsLiking] =
    useState(false);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [solutionContent, setSolutionContent] =
    useState("");

  const [error, setError] = useState("");

  const syncProblemInCache = useCallback(
    (updatedProblem) => {
      queryClient.setQueriesData(
        { queryKey: ["problems"] },
        (oldData) => {
          if (!oldData) return oldData;

          if (Array.isArray(oldData)) {
            return oldData.map((item) =>
              item._id === updatedProblem._id
                ? {
                  ...item,
                  likes: updatedProblem.likes,
                  liked: updatedProblem.liked,
                  solutionCount:
                    updatedProblem.solutionCount,
                  bookmarked:
                    updatedProblem.bookmarked,
                }
                : item
            );
          }

          if (Array.isArray(oldData.data)) {
            return {
              ...oldData,
              data: oldData.data.map((item) =>
                item._id === updatedProblem._id
                  ? {
                    ...item,
                    likes: updatedProblem.likes,
                    liked: updatedProblem.liked,
                    solutionCount:
                      updatedProblem.solutionCount,
                    bookmarked:
                      updatedProblem.bookmarked,
                  }
                  : item
              ),
            };
          }

          return oldData;
        }
      );
    },
    [queryClient]
  );

  /* =========================================================
     FETCH PROBLEM
  ========================================================= */

  const fetchProblem = useCallback(async () => {
    try {
      setLoadingProblem(true);
      setError("");

      const response = await getProblemApi(problemId);

      setProblem(response.data);

      syncProblemInCache(response.data);
    } catch (error) {
      console.error("Failed to fetch problem:", error);

      setError(
        error?.response?.data?.message ||
        "Failed to load problem"
      );
    } finally {
      setLoadingProblem(false);
    }
  }, [problemId, syncProblemInCache]);

  /* =========================================================
     FETCH SOLUTIONS
  ========================================================= */

  const fetchSolutions = useCallback(async () => {
    try {
      setLoadingSolutions(true);

      const response = await getSolutionsApi(problemId);

      setSolutions(response.data || []);
    } catch (error) {
      console.error(
        "Failed to fetch solutions:",
        error
      );
    } finally {
      setLoadingSolutions(false);
    }
  }, [problemId]);

  /* =========================================================
     INITIAL LOAD
  ========================================================= */

  useEffect(() => {
    const loadProblemDetails = async () => {
      await Promise.all([
        fetchProblem(),
        fetchSolutions(),
      ]);
    };

    loadProblemDetails();
  }, [
    fetchProblem,
    fetchSolutions,
    user?._id,
    user?.id,
  ]);

  /* =========================================================
     PROBLEM LIKE
  ========================================================= */

  const handleProblemLike = async () => {
    if (!user || isLiking || !problem) {
      return;
    }

    const previousProblem = problem;
    const wasLiked = Boolean(problem.liked);

    const optimisticProblem = {
      ...problem,
      liked: !wasLiked,
      likes: Math.max(
        0,
        (problem.likes ?? 0) + (wasLiked ? -1 : 1)
      ),
    };

    // 1. Update Problem Details immediately
    setProblem(optimisticProblem);

    // 2. Update Explore / ProblemCard cache immediately
    queryClient.setQueriesData(
      { queryKey: ["problems"] },
      (oldData) => {
        if (!oldData) return oldData;

        if (Array.isArray(oldData)) {
          return oldData.map((item) =>
            item._id === problemId
              ? {
                ...item,
                likes: optimisticProblem.likes,
                liked: optimisticProblem.liked,
              }
              : item
          );
        }

        if (Array.isArray(oldData.data)) {
          return {
            ...oldData,
            data: oldData.data.map((item) =>
              item._id === problemId
                ? {
                  ...item,
                  likes: optimisticProblem.likes,
                  liked: optimisticProblem.liked,
                }
                : item
            ),
          };
        }

        return oldData;
      }
    );

    try {
      setIsLiking(true);

      const response = await toggleProblemLikeApi(problemId);

      // 3. Confirm with actual backend result
      setProblem((current) => ({
        ...current,
        likes: response.likes,
        liked: response.liked,
      }));

      // 4. Sync Explore / ProblemCard with backend result
      queryClient.setQueriesData(
        { queryKey: ["problems"] },
        (oldData) => {
          if (!oldData) return oldData;

          if (Array.isArray(oldData)) {
            return oldData.map((item) =>
              item._id === problemId
                ? {
                  ...item,
                  likes: response.likes,
                  liked: response.liked,
                }
                : item
            );
          }

          if (Array.isArray(oldData.data)) {
            return {
              ...oldData,
              data: oldData.data.map((item) =>
                item._id === problemId
                  ? {
                    ...item,
                    likes: response.likes,
                    liked: response.liked,
                  }
                  : item
              ),
            };
          }

          return oldData;
        }
      );
    } catch (error) {
      console.error("Problem like failed:", error);

      // 5. Rollback Problem Details
      setProblem(previousProblem);

      // 6. Rollback Explore / ProblemCard cache
      queryClient.setQueriesData(
        { queryKey: ["problems"] },
        (oldData) => {
          if (!oldData) return oldData;

          if (Array.isArray(oldData)) {
            return oldData.map((item) =>
              item._id === problemId
                ? {
                  ...item,
                  likes: previousProblem.likes,
                  liked: previousProblem.liked,
                }
                : item
            );
          }

          if (Array.isArray(oldData.data)) {
            return {
              ...oldData,
              data: oldData.data.map((item) =>
                item._id === problemId
                  ? {
                    ...item,
                    likes: previousProblem.likes,
                    liked: previousProblem.liked,
                  }
                  : item
              ),
            };
          }

          return oldData;
        }
      );

      toast.error(
        error?.response?.data?.message ||
        "Failed to update like"
      );
    } finally {
      setIsLiking(false);
    }
  };


  const handleBookmark = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    const currentBookmarked = Boolean(problem?.bookmarked);

    try {
      await toggleBookmarkAsync({
        problemId,
        bookmarked: currentBookmarked,
      });

      // Update ProblemDetails local state immediately
      setProblem((current) => {
        if (!current) return current;

        return {
          ...current,
          bookmarked: !currentBookmarked,
        };
      });
    } catch (error) {
      console.error("Bookmark failed:", error);

      toast.error(
        error?.response?.data?.message ||
        "Failed to update bookmark"
      );
    }
  };
  /* =========================================================
     SOLUTION UPVOTE
  ========================================================= */

  const handleSolutionUpvote = async (solution) => {
    if (!user) {
      return;
    }

    try {
      const response =
        await toggleSolutionUpvoteApi(
          solution._id
        );

      setSolutions((currentSolutions) =>
        currentSolutions.map((item) =>
          item._id === solution._id
            ? {
              ...item,
              voteCount: response.voteCount,
              upvoted: response.upvoted,
            }
            : item
        )
      );
    } catch (error) {
      console.error(
        "Solution upvote failed:",
        error
      );
    }
  };

  /* =========================================================
     ACCEPT SOLUTION
  ========================================================= */

  const handleAcceptSolution = async (solution) => {
    if (!user) {
      return;
    }

    try {
      const response = await acceptSolutionApi(solution._id);

      console.log("ACCEPT RESPONSE:", response.data);

      const updatedSolution = response.data;

      setSolutions((currentSolutions) =>
        currentSolutions.map((item) => ({
          ...item,
          isAccepted:
            String(item._id) === String(updatedSolution._id)
              ? updatedSolution.isAccepted
              : false,
        }))
      );

      await fetchProblem();

      await queryClient.invalidateQueries({
        queryKey: ["problems"],
      });
    } catch (error) {
      console.error("Accept solution failed:", error);

      toast.error(
        error?.response?.data?.message ||
        "Failed to update accepted solution"
      );
    }
  };

  const handleDeleteSolution = async (solution) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this solution?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteSolutionApi(solution._id);

      setSolutions((currentSolutions) =>
        currentSolutions.filter(
          (item) => item._id !== solution._id
        )
      );

      await fetchProblem();

      await queryClient.invalidateQueries({
        queryKey: ["problems"],
      });

      toast.success("Solution deleted successfully");
    } catch (error) {
      console.error("Delete solution failed:", error);

      const message =
        error?.response?.data?.message ||
        "Failed to delete solution";

      toast.error(message);
    }
  };
  /* =========================================================
     CREATE SOLUTION
  ========================================================= */

  const handleSubmitSolution = async (event) => {
    event.preventDefault();

    if (!user) {
      return;
    }

    const content = solutionContent.trim();

    if (!content) {
      return;
    }

    if (content.length < 10) {
      return;
    }

    if (content.length > 5000) {
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await createSolutionApi({
        problemId,
        content,
      });

      const newSolution = {
        ...response.data,
        upvoted: false,
      };

      setSolutions((currentSolutions) => [
        newSolution,
        ...currentSolutions,
      ]);

      setSolutionContent("");

      await fetchProblem();
      await queryClient.invalidateQueries({
        queryKey: ["problems"],
      });
    } catch (error) {
      console.error("Create solution failed:", error);

      const message =
        error?.response?.data?.message ||
        "Failed to create solution";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================================================
     BODY SCROLL LOCK
  ========================================================= */

  useEffect(() => {
    document.body.style.overflow =
      menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* =========================================================
     LOADING
  ========================================================= */

  if (loadingProblem) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-6">
            <div className="h-6 w-40 rounded bg-slate-200" />

            <div className="rounded-[28px] bg-white p-8">
              <div className="h-10 w-3/4 rounded bg-slate-200" />

              <div className="mt-6 h-24 rounded bg-slate-200" />

              <div className="mt-6 h-20 rounded bg-slate-200" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  /* =========================================================
     ERROR
  ========================================================= */

  if (error || !problem) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-950">
            Problem not found
          </h1>

          <p className="mt-2 text-slate-500">
            {error ||
              "This problem may have been removed."}
          </p>

          <Link
            to="/explore"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 font-semibold text-white"
          >
            <ArrowLeft size={16} />
            Back to Explore
          </Link>
        </div>
      </main>
    );
  }

  const problemAuthorId =
    problem.author?._id || problem.author;

  // const isProblemOwner =
  //   String(problemAuthorId) ===
  //   String(user?._id || user?.id);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {/* =================================================
            TOP NAV
        ================================================= */}

        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600"
          >
            <ArrowLeft size={16} />
            Back to Explore
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600 md:hidden"
          >
            <span className="flex flex-col gap-1.5">
              <span className="h-0.5 w-5 rounded-full bg-current" />
              <span className="h-0.5 w-5 rounded-full bg-current" />
              <span className="h-0.5 w-5 rounded-full bg-current" />
            </span>

            Menu
          </button>
        </div>

        {/* =================================================
            PART A — PROBLEM
        ================================================= */}

        <section
          className="overflow-hidden rounded-[28px] border border-slate-200 bg-white/95 shadow-[0_28px_80px_rgba(15,23,42,0.08)] backdrop-blur"
        >
          <div className="flex flex-col gap-6 px-4 pb-6 pt-6 sm:px-6 sm:pb-8 sm:pt-7 lg:flex-row lg:items-start lg:justify-between lg:px-8">
            {/* Problem content */}

            <div className="space-y-5 lg:max-w-4xl">
              {/* Category + Status */}

              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold capitalize text-amber-700">
                  {problem.category}
                </span>

                <span
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${problem.status === "solved"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-700"
                    }`}
                >
                  {problem.status}
                </span>
              </div>

              {/* Title */}

              <div>
                <h1 className="max-w-4xl text-2xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                  {problem.title}
                </h1>

                {/* Author */}

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 sm:h-12 sm:w-12">
                      {problem.author?.avatar?.url ? (
                        <img
                          src={
                            problem.author
                              .avatar.url
                          }
                          alt={
                            problem.author.name
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        getInitials(
                          problem.author?.name
                        )
                      )}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900 sm:text-base">
                        {problem.author?.name ||
                          "Unknown User"}
                      </p>

                      <p className="flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                        <Clock3 size={14} />

                        {getTimeAgo(
                          problem.createdAt
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Tags */}

                  <div className="flex flex-wrap gap-2">
                    {(problem.tags || []).map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                        >
                          #{tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Description */}

              <p className="max-w-4xl whitespace-pre-wrap text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {problem.description}
              </p>

              {/* Stats */}

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 sm:py-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow-sm">
                    <Heart size={18} />
                  </span>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 sm:text-xs">
                      Likes
                    </p>

                    <p className="text-base font-bold text-slate-900 sm:text-lg">
                      {problem.likes ?? 0}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 sm:py-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow-sm">
                    <MessageSquare size={18} />
                  </span>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 sm:text-xs">
                      Solutions
                    </p>

                    <p className="text-base font-bold text-slate-900 sm:text-lg">
                      {problem.solutionCount ??
                        solutions.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Problem actions */}

            <div className="grid grid-cols-3 gap-3 lg:flex lg:flex-col lg:items-stretch">
              {/* LIKE */}

              <button
                type="button"
                disabled={!user || isLiking}
                onClick={handleProblemLike}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 text-xs font-semibold transition sm:px-5 sm:text-sm ${problem.liked
                  ? "bg-rose-100 text-rose-700"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
              >
                <Heart
                  size={18}
                  className={
                    problem.liked
                      ? "fill-current"
                      : ""
                  }
                />

                {problem.likes ?? 0}
              </button>

              {/* BOOKMARK */}

              <button
                type="button"
                disabled={isBookmarking}
                onClick={handleBookmark}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 text-xs font-semibold transition sm:px-5 sm:text-sm ${problem.bookmarked
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                  } ${isBookmarking
                    ? "cursor-not-allowed opacity-60"
                    : ""

                  }`}
              >
                <Bookmark
                  size={18}
                  className={
                    problem.bookmarked
                      ? "fill-current"
                      : ""

                  }
                />

                {problem.bookmarked ? "Saved" : "Save"}
              </button>

              {/* SHARE */}

              <button
                type="button"
                onClick={() =>
                  navigator.clipboard?.writeText(
                    window.location.href
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-3 py-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 sm:px-5 sm:text-sm"
              >
                <Share2 size={18} />
                Share
              </button>
            </div>
          </div>

          {/* Reproduction */}

          <div className="px-4 pb-6 sm:px-6 sm:pb-8">
            <div className="overflow-hidden rounded-3xl bg-slate-950 p-4 text-white shadow-inner sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <Sparkles size={16} />
                Problem Details
              </div>

              <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-2xl bg-slate-900/80 p-4 text-xs leading-6 text-slate-100 sm:p-5 sm:text-sm sm:leading-7">
                {problem.description}
              </pre>
            </div>
          </div>
        </section>

        {/* =================================================
            PART B — SOLUTIONS
        ================================================= */}

        <section className="mt-8 sm:mt-10">
          <div className="mb-4 flex items-center gap-3 text-slate-950 sm:mb-5">
            <MessageSquare
              className="text-indigo-600"
              size={22}
            />

            <h2 className="text-xl font-bold sm:text-3xl">
              {solutions.length} Solutions
            </h2>
          </div>

          {loadingSolutions ? (
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-48 animate-pulse rounded-3xl bg-white"
                />
              ))}
            </div>
          ) : solutions.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <MessageSquare
                className="mx-auto text-slate-300"
                size={40}
              />

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                No solutions yet
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Be the first developer to share a solution.
              </p>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-5">
              {solutions.map((solution) => (
                <SolutionCard
                  key={solution._id}
                  solution={solution}
                  currentUserId={
                    user?._id || user?.id
                  }
                  problemAuthorId={problemAuthorId}
                  onUpvote={handleSolutionUpvote}
                  onAccept={handleAcceptSolution}
                  onDelete={handleDeleteSolution}
                />
              ))}
            </div>
          )}
        </section>

        {/* =================================================
            SUBMIT SOLUTION
        ================================================= */}

        {user && problem.status !== "solved" && (
          <section
            className="mt-8 overflow-hidden rounded-[28px] border border-slate-200 bg-white p-4 shadow-[0_18px_60px_rgba(15,23,42,0.05)] sm:mt-10 sm:p-6"
          >
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-950 sm:text-2xl">
                  Submit Your Solution
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Share your approach with code snippets,
                  edge cases, and rollout notes.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                <Sparkles size={16} />
                Be concise and specific
              </div>
            </div>

            <form
              onSubmit={handleSubmitSolution}
              className="space-y-4"
            >
              <textarea
                value={solutionContent}
                onChange={(event) =>
                  setSolutionContent(
                    event.target.value
                  )
                }
                rows={10}
                maxLength={5000}
                placeholder="Share your approach. Include code snippets and explanations..."
                className="min-h-52 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:px-5 sm:text-base sm:leading-8"
              />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-400">
                  {solutionContent.length} / 5,000
                </p>

                <button
                  type="submit"
                  disabled={
                    isSubmitting ||
                    solutionContent.trim().length < 10
                  }
                  className="inline-flex items-center justify-center gap-2 self-end rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 sm:px-6"
                >
                  <Send size={16} />

                  {isSubmitting
                    ? "Submitting..."
                    : "Submit Solution"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Solved message */}

        {problem.status === "solved" && (
          <div className="mt-8 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:mt-10">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 shrink-0 text-emerald-600"
                size={24}
              />

              <div>
                <h3 className="font-bold text-emerald-900">
                  This problem has been solved
                </h3>

                <p className="mt-1 text-sm leading-6 text-emerald-700">
                  The problem owner accepted a solution.
                  You can still read the discussion and
                  upvote useful solutions.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default ProblemDetails;
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  CheckCircle2,
  Clock3,
  Heart,
  Loader2,
  Lock,
  MessageSquare,
  Send,
  Share2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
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
import AICopilotCard from "./components/AICopilotCard";
import MarkdownRenderer from "../../components/MarkdownRenderer/MarkdownRenderer";
import { copyToClipboard } from "../../utils/clipboard";




// Vote APIs
import {
  toggleProblemLikeApi,
  toggleSolutionUpvoteApi,
} from "../../api/votesApi/vote.api";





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
  isUpvoting = false,
  isAccepting = false,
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
      className={`rounded-3xl border bg-white/95 dark:bg-[#0f1420]/95 p-4 shadow-sm sm:p-6 transition-colors duration-200 ${solution.isAccepted
        ? "border-emerald-500/40 ring-1 ring-emerald-500/30 dark:bg-emerald-950/10"
        : "border-stone-200/80 dark:border-slate-800/80"
        }`}
    >
      {/* Accepted Badge */}

      {solution.isAccepted && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 sm:mb-5">
          <CheckCircle2 size={16} />
          Accepted Solution
        </div>
      )}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        {/* Author + Content */}

        <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-amber-500/10 border border-amber-500/20 text-sm font-bold text-amber-800 dark:text-amber-400 sm:h-12 sm:w-12">
            {solution.author?.avatar?.url ? (
              <img
                src={solution.author.avatar.url}
                alt={solution.author?.username || "Author"}
                className="h-full w-full object-cover"
              />
            ) : (
              (solution.author?.username || "u").charAt(0).toUpperCase()
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h3 className="text-base font-bold text-stone-950 dark:text-white sm:text-lg">
                {solution.author?.username || "developer"}
              </h3>

              <span className="flex items-center gap-1 text-xs text-stone-500 dark:text-slate-400 sm:text-sm">
                <Clock3 size={14} />
                {getTimeAgo(solution.createdAt)}
              </span>
            </div>

            <div className="mt-3 max-w-4xl text-sm leading-6 text-stone-700 dark:text-slate-300 sm:mt-4 sm:text-base sm:leading-8">
              <MarkdownRenderer content={solution.content} />
            </div>
          </div>
        </div>

        {/* Actions */}

        <div className="flex flex-row items-center gap-2.5 shrink-0 self-start">

          {/* UPVOTE */}

          <button
            type="button"
            onClick={() => {
              if (isOwner || isUpvoting) return;
              onUpvote(solution);
            }}
            disabled={isOwner || isUpvoting}
            aria-label={
              solution.upvoted
                ? `Remove upvote (${solution.voteCount ?? 0})`
                : `Upvote solution (${solution.voteCount ?? 0})`
            }
            className={`inline-flex min-w-[72px] items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-all duration-200 active:scale-95 ${
              isOwner
                ? "cursor-not-allowed opacity-50"
                : isUpvoting
                ? "opacity-80 cursor-pointer"
                : "cursor-pointer"
            } ${solution.upvoted
              ? "bg-amber-500 text-stone-950 shadow-sm shadow-amber-500/25"
              : "bg-amber-500/10 text-amber-800 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/20"
              }`}
          >
            {isUpvoting ? (
              <Loader2
                size={16}
                className="animate-spin text-current"
              />
            ) : (
              <ArrowUp
                size={16}
                className={
                  solution.upvoted
                    ? "text-stone-950"
                    : "text-amber-500"
                }
              />
            )}

            <span>{solution.voteCount ?? 0}</span>
          </button>

          {/* ACCEPT */}

          {isProblemOwner && (
            <button
              type="button"
              onClick={() => {
                if ((!canAccept && !solution.isAccepted) || isAccepting) return;
                onAccept(solution);
              }}
              disabled={(!canAccept && !solution.isAccepted) || isAccepting}
              className={`inline-flex min-w-[100px] items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-95 ${
                (!canAccept && !solution.isAccepted)
                  ? "cursor-not-allowed bg-stone-100 dark:bg-slate-800 text-stone-400 dark:text-slate-600 opacity-60"
                  : isAccepting
                  ? "opacity-80 cursor-pointer bg-stone-100 dark:bg-slate-800 text-stone-500"
                  : "cursor-pointer"
              } ${solution.isAccepted
                ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 hover:bg-rose-500/10 hover:text-rose-500"
                : canAccept
                  ? "bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-400 hover:bg-emerald-500/10 hover:text-emerald-500"
                  : ""
                }`}
            >
              {isAccepting ? (
                <Loader2 size={16} className="animate-spin text-current" />
              ) : (
                <CheckCircle2 size={16} />
              )}

              <span>
                {isAccepting
                  ? solution.isAccepted
                    ? "Updating..."
                    : "Accepting..."
                  : solution.isAccepted
                  ? "Accepted"
                  : "Accept"}
              </span>
            </button>
          )}

          {/* DELETE */}

          {isOwner && !solution.isAccepted && (
            <button
              type="button"
              onClick={() => onDelete(solution)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-500/10 border border-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-700 dark:text-rose-400 transition hover:bg-rose-500/20 cursor-pointer active:scale-95"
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
  const location = useLocation();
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

  const [upvotingSolutionId, setUpvotingSolutionId] =
    useState(null);

  const [acceptingSolutionId, setAcceptingSolutionId] =
    useState(null);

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
    if (!user) {
      toast.error("Please sign in to like this problem");
      navigate("/login", { state: { from: location } });
      return;
    }

    if (isLiking || !problem) {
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
      toast.error("Please sign in to bookmark this problem");
      navigate("/login", { state: { from: location } });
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
      toast.error("Please sign in to upvote solutions");
      navigate("/login", { state: { from: location } });
      return;
    }

    if (!solution?._id || upvotingSolutionId === solution._id) {
      return;
    }

    setUpvotingSolutionId(solution._id);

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
      toast.error(
        error?.response?.data?.message ||
          "Failed to update upvote"
      );
    } finally {
      setUpvotingSolutionId(null);
    }
  };

  /* =========================================================
     ACCEPT SOLUTION
  ========================================================= */

  const handleAcceptSolution = async (solution) => {
    if (!user) {
      return;
    }

    if (!solution?._id || acceptingSolutionId === solution._id) {
      return;
    }

    setAcceptingSolutionId(solution._id);

    try {
      const response = await acceptSolutionApi(solution._id);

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

      toast.success(
        updatedSolution.isAccepted
          ? "Solution accepted successfully!"
          : "Solution acceptance removed."
      );
    } catch (error) {
      console.error("Accept solution failed:", error);

      toast.error(
        error?.response?.data?.message ||
        "Failed to update accepted solution"
      );
    } finally {
      setAcceptingSolutionId(null);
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
      <main className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-6">
            <div className="h-6 w-40 rounded-xl bg-stone-200 dark:bg-slate-800" />

            <div className="rounded-[28px] border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-8">
              <div className="h-10 w-3/4 rounded-xl bg-stone-200 dark:bg-slate-800" />

              <div className="mt-6 h-24 rounded-xl bg-stone-200 dark:bg-slate-800" />

              <div className="mt-6 h-20 rounded-xl bg-stone-200 dark:bg-slate-800" />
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
      <main className="flex min-h-screen items-center justify-center bg-[#fbfbfa] dark:bg-[#090b11] px-4 text-stone-900 dark:text-slate-100 transition-colors duration-300">
        <div className="text-center">
          <h1 className="text-2xl font-extrabold text-stone-950 dark:text-white">
            Problem not found
          </h1>

          <p className="mt-2 text-stone-500 dark:text-slate-400">
            {error ||
              "This problem may have been removed."}
          </p>

          <Link
            to="/explore"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3 font-bold text-stone-950 shadow-md shadow-amber-500/25 transition hover:scale-105"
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

  return (
    <main className={`relative min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] text-stone-900 dark:text-slate-100 transition-colors duration-300 ${!user ? "overflow-hidden max-h-screen" : ""}`}>
      <Helmet>
        <title>{`${problem.title || "Problem"} — DevTackle`}</title>
        <meta
          name="description"
          content={
            problem.description
              ? problem.description.replace(/<[^>]*>?/gm, "").slice(0, 160)
              : "Solve real-world bugs and explore verified coding solutions on DevTackle."
          }
        />
        <link rel="canonical" href={`https://www.devtackle.in/problems/${problemId}`} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${problem.title || "Problem"} — DevTackle`} />
        <meta
          property="og:description"
          content={
            problem.description
              ? problem.description.replace(/<[^>]*>?/gm, "").slice(0, 160)
              : "Solve real-world bugs and explore verified coding solutions on DevTackle."
          }
        />
        <meta property="og:url" content={`https://www.devtackle.in/problems/${problemId}`} />
        <meta property="og:image" content="https://www.devtackle.in/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${problem.title || "Problem"} — DevTackle`} />
        <meta
          name="twitter:description"
          content={
            problem.description
              ? problem.description.replace(/<[^>]*>?/gm, "").slice(0, 160)
              : "Solve real-world bugs and explore verified coding solutions on DevTackle."
          }
        />
      </Helmet>
      {/* =================================================
          UNAUTHENTICATED GUEST AUTH MODAL OVERLAY
      ================================================= */}
      {!user && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 dark:bg-stone-950/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-stone-200/90 dark:border-amber-500/25 bg-white/95 dark:bg-[#0f1420]/95 p-6 sm:p-8 text-center shadow-2xl shadow-stone-950/50 backdrop-blur-2xl">
            {/* Ambient Aurora Orbs */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-amber-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -left-12 -bottom-12 h-44 w-44 rounded-full bg-orange-500/15 blur-3xl" />

            {/* Glowing Lock Badge */}
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 via-orange-500/20 to-amber-500/10 border border-amber-500/30 text-amber-500 shadow-lg shadow-amber-500/10 ring-4 ring-amber-500/10">
              <Lock size={28} className="text-amber-500" />
            </div>

            {/* Category Pill */}
            {problem?.category && (
              <span className="inline-block rounded-full bg-amber-500/10 border border-amber-500/20 px-3.5 py-1 text-xs font-bold capitalize text-amber-800 dark:text-amber-400 mb-3">
                {problem.category}
              </span>
            )}

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-950 dark:text-white">
              Please sign in to view details
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
              Join the DevTackle community to access complete technical problem breakdowns, inspect community solutions, and collaborate with developers.
            </p>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-3">
              <Link
                to="/login"
                state={{ from: location }}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-sm font-bold text-stone-950 shadow-md shadow-amber-500/25 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-amber-500/35 active:scale-[0.98]"
              >
                <span>Sign In to DevTackle</span>
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/register"
                className="inline-flex h-12 w-full items-center justify-center rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/80 text-sm font-semibold text-stone-800 dark:text-slate-200 transition hover:bg-stone-100 dark:hover:bg-slate-800"
              >
                Create Free Account
              </Link>

              <Link
                to="/explore"
                className="mt-1 inline-flex items-center justify-center gap-1 text-xs font-semibold text-stone-500 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 transition"
              >
                <ArrowLeft size={14} />
                <span>Back to Explore</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className={`mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10 transition-all duration-300 ${!user ? "filter blur-[6px] sm:blur-[8px] opacity-45 dark:opacity-30 select-none pointer-events-none" : ""}`}>
        {/* =================================================
            TOP NAV
        ================================================= */}

        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 px-4 py-2.5 text-sm font-semibold text-stone-700 dark:text-slate-300 shadow-sm transition hover:border-amber-500/50 hover:text-amber-500 cursor-pointer"
          >
            <ArrowLeft size={16} />
            Back to Explore
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 px-3.5 py-2.5 text-sm font-semibold text-stone-700 dark:text-slate-300 shadow-sm transition hover:border-amber-500/50 hover:text-amber-500 md:hidden cursor-pointer"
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
          className="overflow-hidden rounded-[28px] border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 shadow-sm backdrop-blur"
        >
          <div className="flex flex-col gap-6 px-4 pb-6 pt-6 sm:px-6 sm:pb-8 sm:pt-7 lg:flex-row lg:items-start lg:justify-between lg:px-8">
            {/* Problem content */}

            <div className="space-y-5 flex-1 min-w-0">
              {/* Category + Status */}

              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 text-sm font-semibold capitalize text-amber-800 dark:text-amber-400">
                  {problem.category}
                </span>

                <span
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${problem.status === "solved"
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400"
                    : "bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-400"
                    }`}
                >
                  {problem.status}
                </span>
              </div>

              {/* Title */}

              <div>
                <h1 className="w-full text-2xl font-black tracking-tight text-stone-950 dark:text-white sm:text-4xl lg:text-5xl">
                  {problem.title}
                </h1>

                {/* Author */}

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-amber-500/10 border border-amber-500/20 text-sm font-bold text-amber-800 dark:text-amber-400 sm:h-12 sm:w-12">
                      {problem.author?.avatar?.url ? (
                        <img
                          src={
                            problem.author
                              .avatar.url
                          }
                          alt={
                            problem.author?.username || "Author"
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        (problem.author?.username || "u").charAt(0).toUpperCase()
                      )}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-stone-900 dark:text-white sm:text-base">
                        {problem.author?.username ||
                          "developer"}
                      </p>

                      <p className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400 sm:text-sm">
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
                          className="rounded-full bg-stone-100/90 dark:bg-slate-800/80 px-3 py-1 text-xs font-medium text-stone-600 dark:text-slate-300"
                        >
                          #{tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Stats */}

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 max-w-lg">
                <div className="flex items-center gap-3 rounded-2xl bg-stone-50/80 dark:bg-slate-900/80 px-4 py-3 sm:py-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-slate-800 text-rose-700 dark:text-rose-400 shadow-sm">
                    <Heart size={18} />
                  </span>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 dark:text-slate-400 sm:text-xs">
                      Likes
                    </p>

                    <p className="text-base font-bold text-stone-950 dark:text-white sm:text-lg">
                      {problem.likes ?? 0}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-stone-50/80 dark:bg-slate-900/80 px-4 py-3 sm:py-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-slate-800 text-amber-500 shadow-sm">
                    <MessageSquare size={18} />
                  </span>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 dark:text-slate-400 sm:text-xs">
                      Solutions
                    </p>

                    <p className="text-base font-bold text-stone-950 dark:text-white sm:text-lg">
                      {problem.solutionCount ??
                        solutions.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Problem actions */}

            <div className="grid grid-cols-3 gap-3 lg:flex lg:flex-col lg:items-stretch shrink-0">
              {/* LIKE */}

              <button
                type="button"
                disabled={isLiking}
                onClick={handleProblemLike}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 text-xs font-semibold transition-all duration-200 sm:px-5 sm:text-sm active:scale-95 ${
                  isLiking ? "opacity-75 cursor-pointer" : "cursor-pointer"
                } ${problem.liked
                  ? "bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-400"
                  : "bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-700"
                  }`}
              >
                {isLiking ? (
                  <Loader2 size={18} className="animate-spin text-current" />
                ) : (
                  <Heart
                    size={18}
                    className={
                      problem.liked
                        ? "fill-current"
                        : ""
                    }
                  />
                )}

                {problem.likes ?? 0}
              </button>

              {/* BOOKMARK */}

              <button
                type="button"
                disabled={isBookmarking}
                onClick={handleBookmark}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 text-xs font-semibold transition-all duration-200 sm:px-5 sm:text-sm active:scale-95 ${
                  isBookmarking ? "opacity-75 cursor-pointer" : "cursor-pointer"
                } ${problem.bookmarked
                  ? "bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/25"
                  : "bg-amber-500/10 text-amber-800 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/20"
                  }`}
              >
                {isBookmarking ? (
                  <Loader2 size={18} className="animate-spin text-current" />
                ) : (
                  <Bookmark
                    size={18}
                    className={
                      problem.bookmarked
                        ? "fill-current"
                        : ""
                    }
                  />
                )}

                {problem.bookmarked ? "Saved" : "Save"}
              </button>

              {/* SHARE */}

              <button
                type="button"
                onClick={async () => {
                  const copied = await copyToClipboard(window.location.href);

                  if (copied) {
                    toast.success("Problem link copied to clipboard! 📋");
                  } else {
                    toast.error("Couldn't copy the link. Please copy it from the address bar.");
                  }
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-100 dark:bg-slate-800 px-3 py-3 text-xs font-semibold text-stone-600 dark:text-slate-300 transition hover:bg-stone-200 dark:hover:bg-slate-700 sm:px-5 sm:text-sm cursor-pointer active:scale-95"
              >
                <Share2 size={18} />
                Share
              </button>
            </div>
          </div>

          {/* Problem Description & Snippets (Full Usual Width) */}
          <div className="border-t border-stone-200/80 dark:border-slate-800/80 px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
            <div className="w-full text-base leading-7 text-stone-700 dark:text-slate-300 sm:text-lg sm:leading-8">
              <MarkdownRenderer content={problem.description} />
            </div>
          </div>

          {/* DevTackle AI Copilot (Full Usual Width) */}

          <div className="px-4 pb-6 sm:px-6 sm:pb-8 lg:px-8">
            <AICopilotCard
              problem={problem}
              currentUserId={user?._id || user?.id}
            />
          </div>
        </section>

        {/* =================================================
            PART B — SOLUTIONS
        ================================================= */}

        <section className="mt-8 sm:mt-10">
          <div className="mb-4 flex items-center gap-3 text-stone-950 dark:text-white sm:mb-5">
            <MessageSquare
              className="text-amber-500"
              size={22}
            />

            <h2 className="text-xl font-extrabold sm:text-3xl">
              {solutions.length} Solutions
            </h2>
          </div>

          {loadingSolutions ? (
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-48 animate-pulse rounded-3xl bg-white dark:bg-[#0f1420]"
                />
              ))}
            </div>
          ) : solutions.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-stone-300 dark:border-slate-800 bg-white/95 dark:bg-[#0f1420]/95 p-10 text-center">
              <MessageSquare
                className="mx-auto text-stone-300 dark:text-slate-600"
                size={40}
              />

              <h3 className="mt-4 text-lg font-bold text-stone-950 dark:text-white">
                No solutions yet
              </h3>

              <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">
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
                  isUpvoting={upvotingSolutionId === solution._id}
                  isAccepting={acceptingSolutionId === solution._id}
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
            className="mt-8 overflow-hidden rounded-[28px] border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-4 shadow-sm sm:mt-10 sm:p-6"
          >
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-stone-950 dark:text-white sm:text-2xl">
                  Submit Your Solution
                </h2>

                <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
                  Share your approach with code snippets,
                  edge cases, and rollout notes.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/20 px-4 py-2 text-sm font-semibold text-amber-800 dark:text-amber-400">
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
                className="min-h-52 w-full rounded-3xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 px-4 py-4 text-sm leading-7 text-stone-800 dark:text-slate-200 outline-none transition placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:border-amber-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-amber-500/15 sm:px-5 sm:text-base sm:leading-8 font-mono"
              />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-stone-500 dark:text-slate-400">
                  {solutionContent.length} / 5,000
                </p>

                <button
                  type="submit"
                  disabled={
                    isSubmitting ||
                    solutionContent.trim().length < 10
                  }
                  className="inline-flex items-center justify-center gap-2 self-end rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3 text-sm font-bold text-stone-950 shadow-md shadow-amber-500/25 transition hover:scale-[1.02] cursor-pointer active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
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
          <div className="mt-8 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6 sm:mt-10">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 shrink-0 text-emerald-500"
                size={24}
              />

              <div>
                <h3 className="font-bold text-emerald-800 dark:text-emerald-300">
                  This problem has been solved
                </h3>

                <p className="mt-1 text-sm leading-6 text-emerald-700 dark:text-emerald-400">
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
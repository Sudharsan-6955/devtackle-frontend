import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock3,
  Heart,
  MessageSquare,
  Send,
  Share2,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { problems } from "../Exploare/data";

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35 },
  },
};

function SolutionCard({ solution, onAccept }) {
  const [likes, setLikes] = useState(solution.votes);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked((currentLiked) => {
      setLikes((currentLikes) => currentLikes + (currentLiked ? -1 : 1));
      return !currentLiked;
    });
  };

  return (
    <motion.article
      variants={rowVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`rounded-3xl border bg-white p-4 shadow-[0_18px_60px_rgba(15,23,42,0.05)] sm:p-6 ${solution.isAccepted ? "border-emerald-300 ring-1 ring-emerald-200" : "border-slate-200"}`}
    >
      {solution.isAccepted && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 sm:mb-5">
          <CheckCircle2 size={16} />
          Accepted Solution
        </div>
      )}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 sm:h-12 sm:w-12">
            {solution.initials}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h3 className="text-base font-bold text-slate-950 sm:text-lg">{solution.name}</h3>
              <span className="flex items-center gap-1 text-xs text-slate-500 sm:text-sm">
                <Clock3 size={14} />
                {solution.timeAgo}
              </span>
            </div>

            <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-700 sm:mt-4 sm:text-base sm:leading-8">
              {solution.summary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center lg:self-start">
          <button
            type="button"
            onClick={handleLike}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${liked ? "bg-indigo-600 text-white" : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"}`}
          >
            <Heart size={16} className={liked ? "fill-white text-white" : "text-indigo-600"} />
            {problem.likes}
          </button>

          <button
            type="button"
            onClick={onAccept}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${solution.isAccepted ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500 hover:bg-emerald-50 hover:text-emerald-700"}`}
          >
            <CheckCircle2 size={16} />
            {solution.isAccepted ? "Accepted" : "Accept"}
          </button>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl bg-slate-950 px-4 py-4 text-sm leading-7 text-slate-100 sm:px-5">
        <pre className="whitespace-pre-wrap wrap-break-word">{solution.code}</pre>
      </div>
    </motion.article>
  );
}

const buildSolutions = (problem) => {
  if (!problem) {
    return [];
  }

  if (problem._id === 1) {
    return [
      {
        id: 1,
        name: "David Park",
        initials: "DP",
        timeAgo: "1h ago",
        votes: 34,
        accepted: true,
        summary:
          "The issue is usually a query-key mismatch. In TanStack Query v5, invalidateQueries works best when you await the mutation and invalidate the exact key after it settles.",
        code: "await mutation.mutateAsync(data);\nawait queryClient.invalidateQueries({ queryKey: ['todos'], exact: false });",
      },
      {
        id: 2,
        name: "Elena Volkov",
        initials: "EV",
        timeAgo: "45m ago",
        votes: 18,
        accepted: false,
        summary:
          "Move the invalidation into the mutation's onSuccess callback so the cache refresh happens only after the server confirms the write.",
        code: "const mutation = useMutation({\n  mutationFn: createTodo,\n  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),\n});",
      },
      {
        id: 3,
        name: "Tom Williams",
        initials: "TW",
        timeAgo: "30m ago",
        votes: 8,
        accepted: false,
        summary:
          "Check that the whole app shares one QueryClientProvider. Multiple QueryClient instances can split the cache and make invalidation look broken.",
        code: "const queryClient = new QueryClient();\n\nroot.render(\n  <QueryClientProvider client={queryClient}>\n    <App />\n  </QueryClientProvider>\n);",
      },
    ];
  }

  return [
    {
      id: 1,
      name: "Ava Morgan",
      initials: "AM",
      timeAgo: "1h ago",
      votes: 29,
      accepted: true,
      summary:
        "Start by isolating the smallest reproduction in production mode, then compare the container's memory profile against the local dev build.",
      code: "node --inspect=0.0.0.0:9229 server.js\n# capture heap snapshots after the same request pattern",
    },
    {
      id: 2,
      name: "Noah Patel",
      initials: "NP",
      timeAgo: "52m ago",
      votes: 17,
      accepted: false,
      summary:
        "Watch for retained objects in long-lived closures, unbounded caches, and event listeners that never get removed between requests.",
      code: "const cache = new Map();\nsetInterval(() => {\n  if (cache.size > 1000) cache.clear();\n}, 60_000);",
    },
    {
      id: 3,
      name: "Ivy Chen",
      initials: "IC",
      timeAgo: "34m ago",
      votes: 11,
      accepted: false,
      summary:
        "If the leak only appears in Docker, compare the process limit, GC pressure, and any native dependency differences between the host and container.",
      code: "process.on('SIGUSR2', () => {\n  console.log(process.memoryUsage());\n});",
    },
  ];
};

const ProblemDetails = () => {
  const { problemId } = useParams();
  const [menuOpen, setMenuOpen] = useState(false);

  const problem = useMemo(
    () => problems.find((item) => String(item.id) === problemId),
    [problemId]
  );

  const solutions = useMemo(() => buildSolutions(problem), [problem]);
  const initialAcceptedSolutionId = useMemo(() => {
    return solutions.find((solution) => solution.accepted)?.id ?? null;
  }, [solutions]);
  const [acceptedSolutionId, setAcceptedSolutionId] = useState(initialAcceptedSolutionId);
  const [problemVotes, setProblemVotes] = useState(problem?.votes ?? 0);
  const [problemLiked, setProblemLiked] = useState(false);

  useEffect(() => {
    setAcceptedSolutionId(initialAcceptedSolutionId);
    setProblemVotes(problem?.votes ?? 0);
    setProblemLiked(false);
  }, [initialAcceptedSolutionId, problem]);

  const handleProblemLike = () => {
    setProblemLiked((currentLiked) => {
      setProblemVotes((currentVotes) => currentVotes + (currentLiked ? -1 : 1));
      return !currentLiked;
    });
  };

  const handleAcceptSolution = (solutionId) => {
    setAcceptedSolutionId(solutionId);
    // Ready for backend wiring: call the accept-solution mutation here.
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  if (!problem) {
    return <Navigate to="/explore" replace />;
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.12),transparent_30%),radial-gradient(circle_at_top_right,rgba(14,165,233,0.08),transparent_28%),linear-gradient(to_bottom,#f8fafc,#eef2ff_35%,#ffffff)] py-4 sm:py-6">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600"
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

        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="overflow-hidden rounded-[28px] border border-slate-200 bg-white/95 shadow-[0_28px_80px_rgba(15,23,42,0.08)] backdrop-blur"
        >
          <div className="flex flex-col gap-6 px-4 pb-6 pt-6 sm:px-6 sm:pb-8 sm:pt-7 lg:flex-row lg:items-start lg:justify-between lg:px-8">
            <div className="space-y-5 lg:max-w-4xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-700">
                  {problem.category}
                </span>
                <span className="rounded-full bg-slate-100 px-4 py-1.5 text-sm font-semibold text-slate-700">
                  {problem.status}
                </span>
              </div>

              <div>
                <h1 className="max-w-4xl text-2xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                  {problem.title}
                </h1>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 sm:h-12 sm:w-12">
                      {problem.author.name
                        .split(" ")
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("")}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900 sm:text-base">{problem.author?.name || "Unknown User"}</p>
                      <p className="flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                        <Clock3 size={14} />
                        {problem.timeAgo}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {problem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="max-w-4xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {problem.description}
              </p>

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                {[
                  { icon: Heart, label: "Votes", value: problemVotes },
                  { icon: MessageSquare, label: "Comments", value: problem.comments },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 sm:py-4"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow-sm">
                      <item.icon size={18} />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 sm:text-xs">
                        {item.label}
                      </p>
                      <p className="text-base font-bold text-slate-900 sm:text-lg">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:flex lg:flex-col lg:items-stretch">
              <button
                type="button"
                onClick={handleProblemLike}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-3 py-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 sm:px-5 sm:text-sm"
              >
                <Heart size={18} className={problemLiked ? "fill-current text-slate-700" : "text-slate-600"} />
                {problemVotes}
              </button>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-50 px-3 py-3 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 sm:px-5 sm:text-sm"
              >
                <Bookmark size={18} />
                Save
              </button>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-3 py-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 sm:px-5 sm:text-sm"
              >
                <Share2 size={18} />
                Share
              </button>
            </div>
          </div>

          <div className="px-4 pb-6 sm:px-6 sm:pb-8">
            <div className="overflow-hidden rounded-3xl bg-slate-950 p-4 text-white shadow-inner sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <Sparkles size={16} />
                Reproduction
              </div>

              <pre className="overflow-x-auto whitespace-pre-wrap wrap-break-word rounded-2xl bg-slate-900/80 p-4 text-xs leading-6 text-slate-100 sm:p-5 sm:text-sm sm:leading-7">
{problem._id === 1
  ? "queryClient.invalidateQueries({ queryKey: ['todos'] })\n// Expected: fresh data fetched\n// Actual: stale data persists"
  : `// ${problem.title}\n// Capture the smallest reproducible case.\n// Include the exact code path, inputs, and runtime environment.`}
              </pre>
            </div>
          </div>
        </motion.section>

        <section className="mt-8 sm:mt-10">
          <div className="mb-4 flex items-center gap-3 text-slate-950 sm:mb-5">
            <MessageSquare className="text-indigo-600" size={22} />
            <h2 className="text-xl font-bold sm:text-3xl">{solutions.length} Solutions</h2>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {solutions.map((solution) => (
              <SolutionCard
                key={solution.id}
                solution={{
                  ...solution,
                  isAccepted: acceptedSolutionId === solution.id,
                }}
                onAccept={() => handleAcceptSolution(solution.id)}
              />
            ))}
          </div>
        </section>

        <motion.section
          variants={rowVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-8 overflow-hidden rounded-[28px] border border-slate-200 bg-white p-4 shadow-[0_18px_60px_rgba(15,23,42,0.05)] sm:mt-10 sm:p-6"
        >
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-950 sm:text-2xl">Submit Your Solution</h2>
              <p className="mt-1 text-sm text-slate-500">
                Share your approach with code snippets, edge cases, and rollout notes.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              <Sparkles size={16} />
              Be concise and specific
            </div>
          </div>

          <form className="space-y-4">
            <textarea
              rows={10}
              placeholder="Share your approach. Include code snippets and explanations..."
              className="min-h-52 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:px-5 sm:text-base sm:leading-8"
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-400">0 / 5,000</p>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 self-end rounded-full bg-linear-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-xl sm:px-6"
              >
                <Send size={16} />
                Submit Solution
              </button>
            </div>
          </form>
        </motion.section>
      </div>
    </main>
  );
};

export default ProblemDetails;

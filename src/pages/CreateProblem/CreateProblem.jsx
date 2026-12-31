

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useCreateProblem } from "./hooks/useCreateProblem";

const CATEGORIES = [
  { value: "technology", label: "Technology" },
  { value: "education", label: "Education" },
  { value: "health", label: "Health" },
  { value: "career", label: "Career" },
  { value: "environment", label: "Environment" },
  { value: "social", label: "Social" },
  { value: "other", label: "Other" },
];

export default function CreateProblem() {
  const navigate = useNavigate();
  const {
    mutateAsync: createProblem,
    isPending,
  } = useCreateProblem();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  const addTag = () => {
    const t = tagInput.trim();
    if (!t) return;
    if (tags.includes(t)) return setTagInput("");
    if (tags.length >= 5) return setTagInput("");
    setTags((s) => [...s, t]);
    setTagInput("");
  };

  const removeTag = (t) => setTags((s) => s.filter((x) => x !== t));

  const validate = () => {
    const e = {};

    if (!title.trim()) {
      e.title = "Title is required";
    } else if (title.trim().length < 5) {
      e.title = "Title must be at least 5 characters";
    } else if (title.trim().length > 150) {
      e.title = "Title cannot exceed 150 characters";
    }

    if (!description.trim()) {
      e.description = "Description is required";
    } else if (description.trim().length < 20) {
      e.description = "Description must be at least 20 characters";
    } else if (description.trim().length > 5000) {
      e.description = "Description cannot exceed 5000 characters";
    }

    if (!category) {
      e.category = "Category is required";
    }

    setErrors(e);

    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();

    if (!validate()) return;

    try {
      await createProblem({
        title: title.trim(),
        description: description.trim(),
        category,
        tags,
      });

      toast.success("Problem posted successfully!");
      navigate("/explore");
    } catch (error) {
      console.error("Create problem failed:", error);
      const msg =
        error?.response?.data?.message ||
        "Failed to create problem. Please check your inputs.";
      toast.error(msg);
      if (error?.response?.status === 401) {
        toast.error("Your session has expired. Please log in again.");
        navigate("/login");
      }
    }
  };

  return (
    <main className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] text-stone-900 dark:text-slate-100 py-10 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-950 dark:text-white mb-2">Create a Problem</h1>
        <p className="text-sm text-stone-500 dark:text-slate-400 mb-8">Describe your challenge clearly to get the best solutions from the community.</p>

        <div className="grid gap-8 xl:grid-cols-[1fr_360px]">
          {/* Left form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="rounded-3xl bg-white/95 dark:bg-[#0f1420]/95 border border-stone-200/80 dark:border-slate-800/80 p-6 shadow-sm">
              <label className="block">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-stone-700 dark:text-slate-300">Problem Title *</span>
                  <span className="text-xs text-stone-500 dark:text-slate-400">0/150 — Be specific and concise</span>
                </div>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. React Query cache not invalidating after mutation"
                  className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 px-4 py-3 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                />
                {errors.title && <p className="mt-2 text-xs text-rose-700 dark:text-rose-400">{errors.title}</p>}
              </label>
            </div>

            <div className="rounded-3xl bg-white/95 dark:bg-[#0f1420]/95 border border-stone-200/80 dark:border-slate-800/80 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-stone-700 dark:text-slate-300">Description *</span>
                <div className="text-sm text-stone-500 dark:text-slate-400">0/5,000 — Markdown supported</div>
              </div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={`Describe your problem:\n\n• What are you trying to do?\n• What have you tried?\n• What error are you seeing?\n• Include relevant code snippets`}
                rows={10}
                className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 p-4 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15 font-mono"
              />
              {errors.description && <p className="mt-2 text-xs text-rose-700 dark:text-rose-400">{errors.description}</p>}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isPending}
                className="flex-1 h-12 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 font-bold shadow-md shadow-amber-500/25 transition hover:scale-[1.01] active:scale-[0.98] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isPending ? "Posting..." : "Post Problem"}
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="h-12 rounded-2xl bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-slate-300 px-6 font-semibold transition hover:bg-stone-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>

          {/* Right sidebar */}
          <aside className="space-y-6">
            <div className="rounded-3xl bg-white/95 dark:bg-[#0f1420]/95 border border-stone-200/80 dark:border-slate-800/80 p-5 shadow-sm">
              <label className="block">
                <span className="text-sm font-semibold text-stone-700 dark:text-slate-300">Category *</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 px-4 py-3 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15 cursor-pointer"
                >
                  <option value="" className="bg-white dark:bg-slate-900">Select category</option>

                  {CATEGORIES.map((category) => (
                    <option
                      key={category.value}
                      value={category.value}
                      className="bg-white dark:bg-slate-900"
                    >
                      {category.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="rounded-3xl bg-white/95 dark:bg-[#0f1420]/95 border border-stone-200/80 dark:border-slate-800/80 p-5 shadow-sm">
              <span className="text-sm font-semibold text-stone-700 dark:text-slate-300">Tags</span>
              <div className="mt-3 flex items-center gap-2 flex-wrap">
                {tags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-400">
                    #{t}
                    <button
                      type="button"
                      onClick={() => removeTag(t)}
                      aria-label={`Remove tag ${t}`}
                      className="cursor-pointer text-xs text-amber-800 hover:text-rose-700 dark:text-amber-400 dark:hover:text-rose-400"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  placeholder="Add tag..."
                  className="flex-1 rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 px-3 py-2 text-sm text-stone-900 dark:text-slate-100 outline-none transition focus:border-amber-500"
                />
                <button type="button" onClick={addTag} className="rounded-2xl bg-amber-500 text-stone-950 font-bold px-4 py-2 hover:bg-amber-400 cursor-pointer">+</button>
              </div>
              <p className="mt-2 text-xs text-stone-500 dark:text-slate-400">{tags.length}/5 tags</p>
            </div>

            <div className="rounded-3xl bg-amber-500/10 border border-amber-500/20 p-5">
              <h2 className="text-sm font-bold text-amber-800 dark:text-amber-400">Tips for a great post</h2>
              <ul className="mt-2 text-sm text-stone-700 dark:text-slate-300 list-disc list-inside space-y-1">
                <li>Be specific about the problem</li>
                <li>Include exact error messages</li>
                <li>Show what you've already tried</li>
                <li>Add a minimal code snippet</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
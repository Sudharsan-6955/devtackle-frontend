

import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
      const response = await createProblem({
        title: title.trim(),
        description: description.trim(),
        category,
        tags,
      });

      console.log("Problem created:", response);

      navigate("/explore");
    } catch (error) {
      console.error("Create problem failed:", error);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-3">Create a Problem</h1>
        <p className="text-sm text-slate-500 mb-6">Describe your challenge clearly to get the best solutions from the community.</p>

        <div className="grid gap-8 xl:grid-cols-[1fr_360px]">
          {/* Left form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="rounded-xl bg-white border border-slate-200 p-5">
              <label className="block">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-700">Problem Title *</span>
                  <span className="text-xs text-slate-400">0/150 — Be specific and concise</span>
                </div>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. React Query cache not invalidating after mutation"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none"
                />
                {errors.title && <p className="mt-2 text-xs text-rose-600">{errors.title}</p>}
              </label>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-700">Description *</span>
                <div className="text-sm text-slate-400">0/5,000 — Markdown supported</div>
              </div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={`Describe your problem:\n\n• What are you trying to do?\n• What have you tried?\n• What error are you seeing?\n• Include relevant code snippets`}
                rows={10}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800 outline-none"
              />
              {errors.description && <p className="mt-2 text-xs text-rose-600">{errors.description}</p>}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isPending}
                className="flex-1 h-12 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold disabled:opacity-60"
              >
                {isPending ? "Posting..." : "Post Problem"}
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="h-12 rounded-xl bg-slate-100 text-slate-700 px-6"
              >
                Cancel
              </button>
            </div>
          </form>

          {/* Right sidebar */}
          <aside className="space-y-6">
            <div className="rounded-xl bg-white border border-slate-200 p-4">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Category *</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none"
                >
                  <option value="">Select category</option>

                  {CATEGORIES.map((category) => (
                    <option
                      key={category.value}
                      value={category.value}
                    >
                      {category.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-4">
              <span className="text-sm font-semibold text-slate-700">Tags</span>
              <div className="mt-3 flex items-center gap-2 flex-wrap">
                {tags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700">
                    #{t}
                    <button onClick={() => removeTag(t)} className="text-xs text-indigo-500">×</button>
                  </span>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  placeholder="Add tag..."
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none"
                />
                <button type="button" onClick={addTag} className="rounded-full bg-indigo-600 text-white px-3">+</button>
              </div>
              <p className="mt-2 text-xs text-slate-400">{tags.length}/5 tags</p>
            </div>

            <div className="rounded-xl bg-yellow-50 border border-yellow-200 p-4">
              <h3 className="text-sm font-semibold text-amber-700">Tips for a great post</h3>
              <ul className="mt-2 text-sm text-amber-800 list-disc list-inside space-y-1">
                <li>Be specific about the problem</li>
                <li>Include exact error messages</li>
                <li>Show what you've already tried</li>
                <li>Add a minimal code snippet</li>
              </ul>
            </div>
          </aside>
        </div>
      </div >
    </main >
  );
}
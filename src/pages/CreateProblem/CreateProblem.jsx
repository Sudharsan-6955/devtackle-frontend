// import { useState } from "react";
// import { motion } from "framer-motion";

// import Hero from "./components/Hero";


// const CreateProblem = () => {
//   const [formData, setFormData] = useState({
//     title: "",
//     category: "",
//     difficulty: "",
//     tags: [],
//     description: "",
//     attachments: [],
//   });

//   const [errors, setErrors] = useState({});
//   const [previewMode, setPreviewMode] = useState(false);

//   const updateField = (field, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   return (
//     <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50/40 to-white">

//       {/* Hero */}

//       <Hero />

//       {/* Content */}

//       <section className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

//         <motion.div
//           initial={{
//             opacity: 0,
//             y: 25,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             duration: .5,
//           }}
//           className="grid gap-8 xl:grid-cols-[2fr_380px]"
//         >

//           {/* Left */}

//           <ProblemForm
//             formData={formData}
//             updateField={updateField}
//             errors={errors}
//             previewMode={previewMode}
//             setPreviewMode={setPreviewMode}
//           />

//           {/* Right */}

//           <div className="space-y-6">

//             <FormSidebar
//               formData={formData}
//             />

//           </div>

//         </motion.div>

//       </section>

//       {/* Footer */}

//       <PublishFooter />

//     </main>
//   );
// };

// export default CreateProblem;

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORIES = ["Frontend", "Backend", "Database", "DevOps", "Security"];

export default function CreateProblem() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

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
    if (!title.trim()) e.title = "Title is required";
    if (!description.trim()) e.description = "Description is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    // Mock submit: wait then navigate to dashboard
    setTimeout(() => {
      setSubmitting(false);
      navigate("/dashboard");
    }, 700);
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
                disabled={submitting}
                className="flex-1 h-12 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold"
              >
                {submitting ? "Posting..." : "Post Problem"}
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
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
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
      </div>
    </main>
  );
}
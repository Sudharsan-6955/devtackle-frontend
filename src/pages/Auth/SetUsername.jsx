import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  AtSign,
  User,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/useAuth";
import { setStoredUser } from "../../utils/tokenStorage";
import { updateMeApi } from "../../api/user.api";

export default function SetUsername() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState(() => {
    const initial = user?.username || "";
    return initial.startsWith("user_") ? "" : initial;
  });

  const [name, setName] = useState(() => user?.name || "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // If user already has username set, safely redirect to explore
  useEffect(() => {
    if (user && user.isUsernameSet === true) {
      navigate("/explore", { replace: true });
    }
  }, [user, navigate]);

  // Generate friendly suggestion pills from user's name & email
  const suggestions = useMemo(() => {
    const list = new Set();
    const emailPrefix = (user?.email || "")
      .split("@")[0]
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "");

    const nameClean = (user?.name || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    if (nameClean && nameClean.length >= 3) {
      list.add(nameClean);
      list.add(`${nameClean}_dev`);
    }

    if (emailPrefix && emailPrefix.length >= 3) {
      list.add(emailPrefix);
      list.add(`${emailPrefix}99`);
    }

    if (user?.github) {
      list.add(user.github.toLowerCase());
    }

    return Array.from(list).slice(0, 3);
  }, [user]);

  const validate = () => {
    const clean = username.trim().toLowerCase();
    if (!clean) {
      setError("Please choose a username");
      return false;
    }
    if (clean.length < 3) {
      setError("Username must be at least 3 characters");
      return false;
    }
    if (clean.length > 30) {
      setError("Username cannot exceed 30 characters");
      return false;
    }
    if (!/^[a-z0-9_.]+$/.test(clean)) {
      setError("Only lowercase letters, numbers, underscores, and dots are allowed");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setError("");

    const cleanUsername = username.trim().toLowerCase();
    const cleanName = name.trim() || user?.name || "Developer";

    try {
      const response = await updateMeApi({
        username: cleanUsername,
        name: cleanName,
      });

      const updatedUser = response?.user || {
        ...user,
        username: cleanUsername,
        name: cleanName,
        isUsernameSet: true,
      };

      setUser(updatedUser);
      setStoredUser(updatedUser);

      toast.success(`Welcome to DevTackle, @${cleanUsername}! 🚀`, {
        duration: 4000,
      });

      navigate("/explore", { replace: true });
    } catch (err) {
      console.error("Username setup error:", err);
      const serverMsg =
        err.response?.data?.message ||
        err.message ||
        "Could not set username. Please try another one.";
      setError(serverMsg);
      toast.error(serverMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const avatarUrl = user?.avatar?.url;
  const providerLabel =
    user?.authProvider === "github"
      ? "GitHub"
      : user?.authProvider === "google"
      ? "Google"
      : "Verified";

  return (
    <>
      <Helmet>
        <title>Choose Your Username — DevTackle</title>
      </Helmet>

      <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-[#fbfbfa] dark:bg-[#090b11] px-4 py-12 transition-colors duration-300">
        <div className="relative w-full max-w-lg">
          {/* Ambient Lighting Orbs */}
          <div className="pointer-events-none absolute -top-12 -left-12 h-56 w-56 rounded-full bg-amber-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 -right-12 h-56 w-56 rounded-full bg-orange-500/15 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-7 sm:p-9 shadow-2xl backdrop-blur-xl"
          >
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-400">
              <Sparkles size={14} className="text-amber-500 animate-pulse" />
              <span>Step 1 of 1 &middot; Choose Your Handle</span>
            </div>

            {/* Title */}
            <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-stone-950 dark:text-white">
              Welcome to DevTackle! 👋
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-stone-500 dark:text-slate-400 leading-relaxed">
              We've synced your account. Pick a unique username so other developers can find, mention, and collaborate with you.
            </p>

            {/* Fetched Social Account Preview */}
            <div className="mt-5 flex items-center gap-3.5 rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-stone-50/70 dark:bg-slate-900/60 p-3.5">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={user?.name || "Avatar"}
                  className="h-12 w-12 rounded-2xl object-cover ring-2 ring-amber-500/30 shadow-sm"
                />
              ) : (
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-base font-bold text-stone-950 shadow-sm">
                  {user?.name?.charAt(0)?.toUpperCase() || "D"}
                </div>
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-bold text-stone-900 dark:text-white truncate">
                    {user?.name || "Developer"}
                  </p>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck size={13} />
                  </span>
                </div>
                <p className="text-xs text-stone-500 dark:text-slate-400 truncate">
                  {user?.email}
                </p>
              </div>

              <span className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-stone-600 dark:text-slate-300 shrink-0">
                via {providerLabel}
              </span>
            </div>

            {/* Setup Form */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {/* Display Name */}
              <div>
                <label
                  htmlFor="display-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-slate-300"
                >
                  Full Name
                </label>
                <div className="relative">
                  <User
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 dark:text-slate-400"
                  />
                  <input
                    id="display-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 py-2.5 pl-10 pr-3.5 text-sm font-medium text-stone-900 dark:text-slate-100 outline-none transition duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                  />
                </div>
              </div>

              {/* Username Input */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="setup-username"
                    className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-slate-300"
                  >
                    DevTackle Username <span className="text-amber-500">*</span>
                  </label>
                  <span className="text-[11px] text-stone-500 dark:text-slate-400">
                    {username.length}/30
                  </span>
                </div>

                <div className="relative">
                  <AtSign
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500"
                  />
                  <input
                    id="setup-username"
                    type="text"
                    autoFocus
                    autoComplete="username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""));
                      if (error) setError("");
                    }}
                    placeholder="username"
                    className={`w-full rounded-2xl border py-2.5 pl-10 pr-3.5 text-sm font-bold text-stone-900 dark:text-slate-100 outline-none transition duration-200 ${
                      error
                        ? "border-rose-500 focus:ring-4 focus:ring-rose-500/15"
                        : "border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                    }`}
                  />
                </div>

                {error ? (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-700 dark:text-rose-400">
                    <AlertCircle size={13} />
                    <span>{error}</span>
                  </p>
                ) : (
                  <p className="mt-1 text-[11px] text-stone-500 dark:text-slate-400">
                    Letters, numbers, underscores, and dots only. Min 3 characters.
                  </p>
                )}
              </div>

              {/* Suggestions */}
              {suggestions.length > 0 && (
                <div className="pt-1">
                  <p className="text-[11px] font-semibold text-stone-500 dark:text-slate-400 mb-1.5">
                    Suggested usernames:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => {
                          setUsername(suggestion);
                          setError("");
                        }}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                          username === suggestion
                            ? "border-amber-500 bg-amber-500 text-stone-950 shadow-sm"
                            : "border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-stone-600 dark:text-slate-300 hover:border-amber-500/50 hover:text-amber-500"
                        }`}
                      >
                        @{suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-3">
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  disabled={submitting || !username.trim()}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 py-3 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/25 transition hover:scale-[1.01] hover:shadow-xl hover:shadow-amber-500/30 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Setting up your profile...</span>
                    </>
                  ) : (
                    <>
                      <span>Complete Setup & Enter DevTackle</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}

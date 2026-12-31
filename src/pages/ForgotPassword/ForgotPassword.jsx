import { Link } from "react-router-dom";
import { useState } from "react";
import { Mail, ArrowLeft, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { forgotPasswordApi } from "../../api/auth.api";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await forgotPasswordApi(email);
      setSent(true);
      toast.success(res.message || "Password reset link sent! Check your inbox.");
    } catch (err) {
      const msg =
        err.response?.data?.message || "Failed to send reset link. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#fbfbfa] dark:bg-[#090b11] py-12 px-4 transition-colors duration-300">
      <div className="w-full max-w-md rounded-3xl bg-white/95 dark:bg-[#0f1420]/95 border border-stone-200/80 dark:border-slate-800/80 p-8 sm:p-10 shadow-[0_18px_46px_rgba(0,0,0,0.08)] backdrop-blur-xl">
        <h1 className="text-2xl font-extrabold text-stone-950 dark:text-white">
          Forgot Password
        </h1>
        <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">
          Enter your registered email and we&apos;ll send you a secure link to reset your password.
        </p>

        {error && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/80 dark:bg-rose-950/30 p-3.5 text-xs text-rose-700 dark:text-rose-300">
            <AlertCircle size={16} className="mt-0.5 shrink-0 text-rose-700 dark:text-rose-400" />
            <p>{error}</p>
          </div>
        )}

        {!sent ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-stone-700 dark:text-slate-300">
                Email address
              </span>
              <div className="mt-2 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 dark:text-slate-400" size={18} />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                  className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 pl-12 pr-4 py-3 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                />
              </div>
            </label>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 font-bold py-3 text-sm shadow-md shadow-amber-500/25 transition hover:scale-[1.01] disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <RefreshCw size={15} className="animate-spin" />
                    Sending link...
                  </>
                ) : (
                  "Send Reset Link"
                )}
              </button>
              <Link
                to="/login"
                className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-800/80 px-5 py-3 text-stone-700 dark:text-slate-300 font-semibold text-sm transition hover:bg-stone-100 dark:hover:bg-slate-700 inline-flex items-center justify-center"
              >
                Back
              </Link>
            </div>
          </form>
        ) : (
          <div className="mt-6 space-y-4 text-sm text-stone-700 dark:text-slate-300">
            <div className="rounded-2xl border border-amber-300/80 dark:border-amber-800/80 bg-amber-50/80 dark:bg-amber-950/40 p-4 space-y-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-amber-800 dark:text-amber-400" />
                <div>
                  <p className="font-semibold text-amber-900 dark:text-amber-200">Reset instructions sent!</p>
                  <p className="text-xs text-amber-800 dark:text-amber-300 mt-1 leading-relaxed">
                    If an account is associated with <strong className="text-amber-800 dark:text-amber-400">{email}</strong>, a password reset link has been dispatched.
                  </p>
                </div>
              </div>
              <p className="text-xs text-stone-500 dark:text-slate-400 pt-1">
                💡 Please check your <strong>Spam / Junk</strong> folder if the email doesn&apos;t arrive within a minute. The link expires in 15 minutes.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSent(false)}
                className="text-xs font-semibold text-stone-500 hover:text-amber-600 transition"
              >
                Try different email
              </button>
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 font-bold text-xs text-amber-800 dark:text-amber-400 hover:underline"
              >
                <ArrowLeft size={14} /> Back to login
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ForgotPassword;

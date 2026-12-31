import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Lock, Eye, EyeOff, CheckCircle2, AlertCircle, RefreshCw, ArrowRight } from "lucide-react";
import { resetPasswordApi } from "../../api/auth.api";
import toast from "react-hot-toast";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!token) {
      setError("Reset token is missing from the link.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await resetPasswordApi(token, password);
      setSuccess(true);
      toast.success(res.message || "Password reset successfully!");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Invalid or expired password reset link. Please request a new one.";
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
          Reset Password
        </h1>
        <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">
          Enter your new password below to regain access to your account.
        </p>

        {error && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/80 dark:bg-rose-950/30 p-3.5 text-xs text-rose-700 dark:text-rose-300">
            <AlertCircle size={16} className="mt-0.5 shrink-0 text-rose-700 dark:text-rose-400" />
            <p>{error}</p>
          </div>
        )}

        {!success ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* New Password */}
            <label className="block">
              <span className="text-sm font-semibold text-stone-700 dark:text-slate-300">
                New Password
              </span>
              <div className="mt-2 relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 dark:text-slate-400" size={18} />
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  placeholder="At least 6 characters"
                  className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 pl-12 pr-12 py-3 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-amber-500 p-1 transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            {/* Confirm Password */}
            <label className="block">
              <span className="text-sm font-semibold text-stone-700 dark:text-slate-300">
                Confirm Password
              </span>
              <div className="mt-2 relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 dark:text-slate-400" size={18} />
                <input
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  placeholder="Re-enter your password"
                  className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 pl-12 pr-12 py-3 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-amber-500 p-1 transition"
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 font-bold py-3 text-sm shadow-md shadow-amber-500/25 transition hover:scale-[1.01] disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw size={15} className="animate-spin" />
                  Updating password...
                </>
              ) : (
                "Update Password"
              )}
            </button>
          </form>
        ) : (
          <div className="mt-6 space-y-4 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 size={30} />
            </div>
            <h2 className="text-xl font-bold text-stone-950 dark:text-white">Password Updated!</h2>
            <p className="text-sm text-stone-500 dark:text-slate-400 leading-relaxed">
              Your password has been successfully reset. You can now log in using your new credentials.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 font-bold py-3 text-sm shadow-md shadow-amber-500/25 transition hover:scale-[1.01] cursor-pointer"
              >
                Continue to Login
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="text-xs font-semibold text-stone-500 hover:text-amber-600 dark:hover:text-amber-400 transition"
          >
            &larr; Back to Login
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;

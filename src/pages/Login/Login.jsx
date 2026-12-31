import { Link, useNavigate, useLocation, Navigate } from "react-router-dom";
import { ArrowRight, Lock, Mail, Eye, EyeOff, AlertCircle, RefreshCw, Send, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/useAuth";
import { resendVerificationApi } from "../../api/auth.api";
import toast from "react-hot-toast";
import SocialAuthButtons from "../../components/auth/SocialAuthButtons";

function LoginForm() {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.registeredEmail || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [isUnverified, setIsUnverified] = useState(false);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const { login } = useAuth();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search || ""}`
    : typeof location.state?.from === "string"
      ? location.state.from
      : "/dashboard";

  // Countdown timer for resending verification email
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => {
      setCountdown((c) => c - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const validate = () => {
    const e = {};
    if (!email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors({});
    setIsUnverified(false);

    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (err) {
      const serverMsg = err.response?.data?.message;
      const unverified =
        err.response?.data?.isEmailVerified === false ||
        err.response?.status === 403 ||
        serverMsg?.toLowerCase().includes("verify your email");

      setIsUnverified(Boolean(unverified));

      setErrors({
        form:
          serverMsg && !serverMsg.toLowerCase().includes("refresh token")
            ? serverMsg
            : "Incorrect email or password. Please check your credentials and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email) {
      setErrors((prev) => ({ ...prev, email: "Please enter your email first." }));
      return;
    }
    if (countdown > 0) return;

    setResending(true);
    try {
      const res = await resendVerificationApi(email);
      toast.success(
        res.message || "Verification email resent! Please check your inbox and spam folder.",
        { duration: 6000 }
      );
      setCountdown(60);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to resend verification email. Please try again."
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      {/* Newly registered helper banner */}
      {location.state?.registeredEmail && !errors.form && (
        <div
          className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
            location.state?.emailSent === false
              ? "border-amber-300 dark:border-amber-700/60 bg-amber-500/10 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200"
              : "border-amber-200 dark:border-amber-900/40 bg-amber-50/90 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200"
          }`}
        >
          {location.state?.emailSent === false ? (
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-800 dark:text-amber-400" />
          ) : (
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-amber-800 dark:text-amber-400" />
          )}
          <div className="space-y-2 w-full">
            <p className="font-semibold">
              {location.state?.emailSent === false
                ? "Account created, but email delivery is slightly delayed!"
                : "Account created successfully!"}
            </p>
            <p className="text-xs text-amber-800/90 dark:text-amber-300 leading-relaxed">
              {location.state?.emailSent === false
                ? `We created your account, but couldn't deliver the link to ${location.state.registeredEmail} immediately. Click below to resend now:`
                : `We sent a verification link to ${location.state.registeredEmail}. Please verify your email before logging in (check your Spam folder if needed).`}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={handleResendVerification}
                disabled={resending || countdown > 0}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-3 py-1.5 text-xs shadow-sm transition disabled:opacity-50 cursor-pointer"
              >
                {resending ? (
                  <>
                    <RefreshCw size={12} className="animate-spin" />
                    Sending email...
                  </>
                ) : countdown > 0 ? (
                  `Resend available in ${countdown}s`
                ) : (
                  <>
                    <Send size={12} />
                    Resend verification email
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Unverified email alert with one-click resend button */}
      {errors.form && isUnverified && (
        <div className="rounded-2xl border border-amber-300/80 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/40 p-4 text-sm text-amber-950 dark:text-amber-100 space-y-3">
          <div className="flex items-start gap-3">
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-800 dark:text-amber-400" />
            <div className="space-y-1">
              <p className="font-semibold text-amber-900 dark:text-amber-200">{errors.form}</p>
              <p className="text-xs text-amber-800/90 dark:text-amber-300/90 leading-relaxed">
                Didn&apos;t receive the email? Please check your <strong>Spam</strong> or <strong>Junk</strong> folder, or click below to receive a new link.
              </p>
            </div>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={handleResendVerification}
              disabled={resending || countdown > 0}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 py-2 text-xs shadow-sm transition disabled:opacity-50 cursor-pointer"
            >
              {resending ? (
                <>
                  <RefreshCw size={13} className="animate-spin" />
                  Sending email...
                </>
              ) : countdown > 0 ? (
                `Resend available in ${countdown}s`
              ) : (
                <>
                  <Send size={13} />
                  Resend verification email
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Standard error alert for other issues */}
      {errors.form && !isUnverified && (
        <div className="flex items-start gap-3 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/80 dark:bg-rose-950/30 p-4 text-sm text-rose-700 dark:text-rose-300">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-rose-700 dark:text-rose-400" />
          <p className="leading-snug">{errors.form}</p>
        </div>
      )}

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-stone-700 dark:text-slate-300">
          Email
        </span>
        <span className="relative block">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500 dark:text-slate-400" />
          <input
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="h-12 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/90 pl-12 pr-4 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
          />
        </span>
        {errors.email && (
          <p className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">{errors.email}</p>
        )}
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-stone-700 dark:text-slate-300">
          Password
        </span>
        <span className="relative block">
          <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500 dark:text-slate-400" />
          <input
            value={password}
            onChange={(ev) => setPassword(ev.target.value)}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
            className="h-12 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/90 pl-12 pr-12 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-stone-400 hover:text-amber-500 dark:text-slate-500 dark:hover:text-amber-400 transition cursor-pointer"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </span>
        {errors.password && (
          <p className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">{errors.password}</p>
        )}
      </label>

      <div className="flex items-center justify-between gap-3 text-sm">
        <label className="inline-flex items-center gap-2 text-stone-600 dark:text-slate-400 cursor-pointer">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-stone-300 dark:border-slate-700 text-amber-500 focus:ring-amber-500 accent-amber-500"
          />
          Remember me
        </label>
        <Link
          to="/ForgotPassword"
          className="font-semibold text-amber-800 dark:text-amber-400 hover:text-amber-500 transition"
        >
          Forgot Password?
        </Link>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-sm font-bold text-stone-950 shadow-md shadow-amber-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/35 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
      >
        {loading ? "Signing in..." : "Login"}
        <ArrowRight size={18} />
      </button>

      <SocialAuthButtons actionText="sign in" />
    </form>
  );
}

const Login = () => {
  const { user, authInitializing } = useAuth();
  const location = useLocation();

  if (!authInitializing && user) {
    const from = location.state?.from?.pathname
      ? `${location.state.from.pathname}${location.state.from.search || ""}`
      : typeof location.state?.from === "string"
        ? location.state.from
        : "/dashboard";

    return <Navigate to={from} replace />;
  }

  return (
    <section className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] px-4 py-10 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#0f1420]/95 p-8 shadow-[0_18px_46px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">Sign in</p>
          <h1 className="mt-3 text-4xl font-extrabold text-stone-950 dark:text-white sm:text-5xl">Welcome back</h1>
          <p className="mt-3 text-base text-stone-500 dark:text-slate-400 sm:text-lg">Login to continue solving real-world technical problems.</p>

          <div className="mt-8 space-y-5">
            {/* Controlled inputs and simple validation handled below */}
            <LoginForm />
          </div>

          <p className="mt-6 text-center text-sm text-stone-500 dark:text-slate-400">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-bold text-amber-800 dark:text-amber-400 hover:text-amber-500">
              Create one
            </Link>
          </p>
        </article>

        <aside className="rounded-3xl border border-amber-500/20 bg-gradient-to-br from-[#121724] via-[#161c2c] to-[#0c101a] p-8 text-white shadow-xl sm:p-10 relative overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-500/15 blur-3xl" />
          
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">DevTackle Community</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl text-white">Your Developer Workspace</h2>
          <p className="mt-3 text-slate-300 leading-relaxed text-sm sm:text-base">
            Join thousands of developers solving real-world challenges, exploring verified solutions, and building engineering authority.
          </p>
          <ul className="mt-6 space-y-3.5 text-sm text-slate-300 sm:text-base">
            <li className="flex items-start gap-2.5">
              <span className="text-amber-400 font-bold">✓</span>
              <span>Discover trending real-world problems and community-tested solutions</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-amber-400 font-bold">✓</span>
              <span>Save problems to your personal bookmark collection for quick reference</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-amber-400 font-bold">✓</span>
              <span>Share technical insights, earn accepted answers, and boost your developer score</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default Login;
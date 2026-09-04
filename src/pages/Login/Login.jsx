import { Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowRight, Lock, Mail, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/useAuth";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search || ""}`
    : typeof location.state?.from === "string"
      ? location.state.from
      : "/dashboard";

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
    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (err) {
      const serverMsg = err.response?.data?.message;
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

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      {errors.form && (
        <div className="flex items-start gap-3 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/80 dark:bg-rose-950/30 p-4 text-sm text-rose-700 dark:text-rose-300">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-rose-500" />
          <p className="leading-snug">{errors.form}</p>
        </div>
      )}

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-stone-700 dark:text-slate-300">
          Email
        </span>
        <span className="relative block">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400 dark:text-slate-500" />
          <input
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            type="email"
            placeholder="you@company.com"
            className="h-12 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/90 pl-12 pr-4 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
          />
        </span>
        {errors.email && (
          <p className="mt-1.5 text-xs font-medium text-rose-500">{errors.email}</p>
        )}
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-stone-700 dark:text-slate-300">
          Password
        </span>
        <span className="relative block">
          <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400 dark:text-slate-500" />
          <input
            value={password}
            onChange={(ev) => setPassword(ev.target.value)}
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            className="h-12 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/90 pl-12 pr-12 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-stone-400 hover:text-amber-500 dark:text-slate-500 dark:hover:text-amber-400 transition"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </span>
        {errors.password && (
          <p className="mt-1.5 text-xs font-medium text-rose-500">{errors.password}</p>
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
          className="font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 transition"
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
    </form>
  );
}

const Login = () => {
  return (
    <section className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] px-4 py-10 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#0f1420]/95 p-8 shadow-[0_18px_46px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">Sign in</p>
          <h1 className="mt-3 text-4xl font-extrabold text-stone-950 dark:text-white sm:text-5xl">Welcome back</h1>
          <p className="mt-3 text-base text-stone-500 dark:text-slate-400 sm:text-lg">Login to continue solving real-world technical problems.</p>

          <div className="mt-8 space-y-5">
            {/* Controlled inputs and simple validation handled below */}
            <LoginForm />
          </div>

          <p className="mt-6 text-center text-sm text-stone-500 dark:text-slate-400">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-bold text-amber-600 dark:text-amber-400 hover:text-amber-500">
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
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import ForgotPassword from "../ForgotPassword/ForgotPassword";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const validate = () => {
    const e = {};
    if (!email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Invalid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (err) {
      setErrors({
        form:
          err.response?.data?.message ||
          "Something went wrong"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-slate-700">Email</span>
        <span className="relative block">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            type="email"
            placeholder="you@company.com"
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-800 outline-none ring-indigo-200 transition focus:ring-2"
          />
        </span>
        {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
        <span className="relative block">
          <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            value={password}
            onChange={(ev) => setPassword(ev.target.value)}
            type="password"
            placeholder="••••••••"
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-800 outline-none ring-indigo-200 transition focus:ring-2"
          />
        </span>
        {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password}</p>}
      </label>

      <div className="flex items-center justify-between gap-3 text-sm">
        <label className="inline-flex items-center gap-2 text-slate-600">
          <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
          Remember me
        </label>
        <Link to="/ForgotPassword" className="font-semibold text-indigo-600 hover:text-indigo-700">Forgot Password?</Link>
      </div>

      {errors.form && <p className="text-sm text-rose-600">{errors.form}</p>}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-[0_12px_30px_rgba(79,70,229,0.35)] transition hover:-translate-y-0.5"
      >
        {loading ? "Signing in..." : "Login"}
        <ArrowRight size={18} />
      </button>
    </form>
  );
}

const Login = () => {
  return (
    <section className="min-h-screen bg-[radial-gradient(circle_at_top,_#eef2ff_0%,_#f8fbff_45%,_#ffffff_100%)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-200/80 bg-white/85 p-8 shadow-[0_18px_46px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Sign in</p>
          <h1 className="mt-3 text-4xl font-extrabold text-slate-900 sm:text-5xl">Welcome back</h1>
          <p className="mt-3 text-base text-slate-500 sm:text-lg">Login to continue solving real-world technical problems.</p>

          <div className="mt-8 space-y-5">
            {/* Controlled inputs and simple validation handled below */}
            <LoginForm />
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-bold text-indigo-600 hover:text-indigo-700">
              Create one
            </Link>
          </p>
        </article>

        <aside className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-600 p-8 text-white shadow-[0_18px_46px_rgba(79,70,229,0.3)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-100">DevSolve Flow</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Login to your developer workspace</h2>
          <p className="mt-3 text-indigo-100">
            Secure JWT auth with refresh token lifecycle, notifications, bookmarks, and reputation growth.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-indigo-100 sm:text-base">
            <li>• Access trending problems and community solutions</li>
            <li>• Continue saved bookmarks and recent drafts</li>
            <li>• Track upvotes, accepted answers, and profile reputation</li>
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default Login;
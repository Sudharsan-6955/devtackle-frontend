import { Link, useNavigate, Navigate } from "react-router-dom";
import { ArrowRight, Lock, Mail, User, UserRound, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/useAuth";
import toast from "react-hot-toast";
import SocialAuthButtons from "../../components/auth/SocialAuthButtons";

const Register = () => {
  const { user, authInitializing } = useAuth();

  if (!authInitializing && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <section className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] px-4 py-10 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#0f1420]/95 p-8 shadow-[0_18px_46px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">Create account</p>
          <h1 className="mt-3 text-4xl font-extrabold text-stone-950 dark:text-white sm:text-5xl">Join DevTackle</h1>
          <p className="mt-3 text-base text-stone-500 dark:text-slate-400 sm:text-lg">
            Create your profile, verify email, and start collaborating with developers worldwide.
          </p>

          <RegisterForm />

          <p className="mt-6 text-center text-sm text-stone-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-amber-800 dark:text-amber-400 hover:text-amber-500 transition">
              Login
            </Link>
          </p>
        </article>

        <aside className="rounded-3xl border border-amber-500/20 bg-gradient-to-br from-[#121724] via-[#161c2c] to-[#0c101a] p-8 text-white shadow-xl sm:p-10 relative overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-500/15 blur-3xl" />

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Quick Onboarding</p>
          <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">How It Works</h2>
          <p className="mt-2 text-sm text-slate-300">Get set up in less than a minute and start collaborating.</p>

          <ol className="mt-6 space-y-4">
            {[
              "Fill details and create account",
              "Receive verification link in email",
              "Verify account and continue to login",
              "Access your developer dashboard & start solving problems",
            ].map((item, index) => (
              <li key={item} className="flex items-start gap-3">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500/20 border border-amber-500/30 text-xs font-bold text-amber-300">
                  {index + 1}
                </span>
                <p className="text-sm text-slate-300 leading-snug">{item}</p>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
};

export default Register;

function RegisterForm() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    const trimmedName = name.trim();
    const trimmedUsername = username.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || trimmedName.length < 2) {
      e.name = "Name must be at least 2 characters";
    }

    if (!trimmedUsername || trimmedUsername.length < 3) {
      e.username = "Username must be at least 3 characters";
    } else if (!/^[a-zA-Z0-9_.]+$/.test(trimmedUsername)) {
      e.username = "Letters, numbers, underscores, or dots only";
    }

    if (!trimmedEmail) {
      e.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      e.email = "Invalid email address";
    }

    if (!password) {
      e.password = "Password is required";
    } else if (password.length < 6) {
      e.password = "Password must be at least 6 characters";
    }

    if (password !== confirm) {
      e.confirm = "Passwords do not match";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors({});
    try {
      const res = await register({
        name: name.trim(),
        username: username.trim().toLowerCase(),
        email: email.trim().toLowerCase(),
        password,
      });
      toast.success(
        res?.message ||
          "Registration successful! Please check your email (including spam folder) to verify your account.",
        {
          duration: 6000,
        }
      );
      navigate("/login", {
        state: {
          registeredEmail: email.trim().toLowerCase(),
          emailSent: res?.emailSent !== false,
          serverMessage: res?.message,
        },
      });
    } catch (err) {
      setErrors({
        form:
          err.response?.data?.message ||
          "Registration failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
      {errors.form && (
        <div className="flex items-start gap-3 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/80 dark:bg-rose-950/30 p-4 text-sm text-rose-700 dark:text-rose-300">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-rose-700 dark:text-rose-400" />
          <p className="leading-snug">{errors.form}</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-stone-700 dark:text-slate-300">Full Name</span>
          <span className="relative block">
            <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500 dark:text-slate-400" />
            <input value={name} onChange={(ev) => setName(ev.target.value)} type="text" autoComplete="name" placeholder="John Carter" className="h-12 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/90 pl-12 pr-4 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15" />
          </span>
          {errors.name && <p className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">{errors.name}</p>}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-stone-700 dark:text-slate-300">Username</span>
          <span className="relative block">
            <UserRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500 dark:text-slate-400" />
            <input value={username} onChange={(ev) => setUsername(ev.target.value)} type="text" autoComplete="username" placeholder="john_dev" className="h-12 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/90 pl-12 pr-4 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15" />
          </span>
          {errors.username && <p className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">{errors.username}</p>}
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-stone-700 dark:text-slate-300">Email</span>
        <span className="relative block">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500 dark:text-slate-400" />
          <input value={email} onChange={(ev) => setEmail(ev.target.value)} type="email" autoComplete="email" placeholder="you@company.com" className="h-12 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/90 pl-12 pr-4 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15" />
        </span>
        {errors.email && <p className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">{errors.email}</p>}
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-stone-700 dark:text-slate-300">Password</span>
          <span className="relative block">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500 dark:text-slate-400" />
            <input
              value={password}
              onChange={(ev) => setPassword(ev.target.value)}
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••"
              className="h-12 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/90 pl-12 pr-11 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-stone-400 hover:text-amber-500 dark:text-slate-500 dark:hover:text-amber-400 transition"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </span>
          {errors.password && <p className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">{errors.password}</p>}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-stone-700 dark:text-slate-300">Confirm Password</span>
          <span className="relative block">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500 dark:text-slate-400" />
            <input
              value={confirm}
              onChange={(ev) => setConfirm(ev.target.value)}
              type={showConfirm ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••"
              className="h-12 w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/90 pl-12 pr-11 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              aria-label={showConfirm ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-stone-400 hover:text-amber-500 dark:text-slate-500 dark:hover:text-amber-400 transition cursor-pointer"
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </span>
          {errors.confirm && <p className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">{errors.confirm}</p>}
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-sm font-bold text-stone-950 shadow-md shadow-amber-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/35 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
      >
        {loading ? "Creating account…" : "Create Account"}
        <ArrowRight size={18} />
      </button>

      <SocialAuthButtons actionText="sign up" />
    </form>
  );
}

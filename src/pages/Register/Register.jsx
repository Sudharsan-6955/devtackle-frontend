import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Lock, Mail, User, UserRound } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const Register = () => {
  return (
    <section className="min-h-screen bg-[radial-gradient(circle_at_top,_#eef2ff_0%,_#f8fbff_45%,_#ffffff_100%)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-[0_18px_46px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Create account</p>
          <h1 className="mt-3 text-4xl font-extrabold text-slate-900 sm:text-5xl">Join DevSolve</h1>
          <p className="mt-3 text-base text-slate-500 sm:text-lg">
            Create your profile, verify email, and start collaborating with developers worldwide.
          </p>

          <RegisterForm />

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-indigo-600 hover:text-indigo-700">
              Login
            </Link>
          </p>
        </article>

        <aside className="rounded-3xl border border-indigo-100 bg-white p-8 shadow-[0_18px_46px_rgba(15,23,42,0.08)] sm:p-10">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Signup flow</h2>
          <ol className="mt-6 space-y-4">
            {[
              "Fill details and create account",
              "Receive verification link in email",
              "Verify account and continue to login",
              "Access dashboard with JWT + refresh token",
            ].map((item, index) => (
              <li key={item} className="flex items-start gap-3">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                  {index + 1}
                </span>
                <p className="text-sm text-slate-600">{item}</p>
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
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!name) e.name = "Full name is required";
    if (!username) e.username = "Username is required";
    if (!email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Invalid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Password must be at least 6 characters";
    if (password !== confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register({
        name,
        username,
        email,
        password,
      });
      alert("Registration successful. Please check your email to verify your account.");

      navigate("/login");
    } catch (err) {
      setErrors({
        form:
          err.response?.data?.message ||
          "Registration failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Full Name</span>
          <span className="relative block">
            <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input value={name} onChange={(ev) => setName(ev.target.value)}  type="text" placeholder="John Carter" className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-800 outline-none ring-indigo-200 transition focus:ring-2" />
          </span>
          {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Username</span>
          <span className="relative block">
            <UserRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input value={username} onChange={(ev) => setUsername(ev.target.value)} type="text" placeholder="@john" className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-800 outline-none ring-indigo-200 transition focus:ring-2" />
          </span>
          {errors.username && <p className="mt-1 text-xs text-rose-600">{errors.username}</p>}
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-slate-700">Email</span>
        <span className="relative block">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input value={email} onChange={(ev) => setEmail(ev.target.value)} type="email" placeholder="you@company.com" className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-800 outline-none ring-indigo-200 transition focus:ring-2" />
        </span>
        {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
          <span className="relative block">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input value={password} onChange={(ev) => setPassword(ev.target.value)} type="password" placeholder="••••••••" className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-800 outline-none ring-indigo-200 transition focus:ring-2" />
          </span>
          {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password}</p>}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Confirm Password</span>
          <span className="relative block">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input value={confirm} onChange={(ev) => setConfirm(ev.target.value)} type="password" placeholder="••••••••" className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-800 outline-none ring-indigo-200 transition focus:ring-2" />
          </span>
          {errors.confirm && <p className="mt-1 text-xs text-rose-600">{errors.confirm}</p>}
        </label>
      </div>

      {errors.form && <p className="text-sm text-rose-600">{errors.form}</p>}

      <button type="submit" disabled={loading} className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-[0_12px_30px_rgba(79,70,229,0.35)] transition hover:-translate-y-0.5">
        {loading ? 'Creating…' : 'Create Account'}
        <ArrowRight size={18} />
      </button>
    </form>
  );
}

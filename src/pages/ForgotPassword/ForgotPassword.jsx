import { Link } from "react-router-dom";
import { useState } from "react";
import { Mail } from "lucide-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock send
    setSent(true);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#fbfbfa] dark:bg-[#090b11] py-12 px-4 transition-colors duration-300">
      <div className="w-full max-w-md rounded-3xl bg-white/95 dark:bg-[#0f1420]/95 border border-stone-200/80 dark:border-slate-800/80 p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold text-stone-950 dark:text-white">Forgot password</h1>
        <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">Enter your account email and we'll send password reset instructions.</p>

        {!sent ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-stone-700 dark:text-slate-300">Email</span>
              <div className="mt-2 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 dark:text-slate-500" />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@company.com"
                  className="w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/80 pl-12 pr-4 py-3 text-sm text-stone-900 dark:text-slate-100 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15"
                />
              </div>
            </label>

            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 font-bold py-3 shadow-md shadow-amber-500/25 transition hover:scale-[1.01]">Send reset link</button>
              <Link to="/login" className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-800/80 px-5 py-3 text-stone-700 dark:text-slate-300 font-semibold transition hover:bg-stone-100 dark:hover:bg-slate-700">Back</Link>
            </div>
          </form>
        ) : (
          <div className="mt-6 text-sm text-stone-700 dark:text-slate-300">
            <p>A password reset link was sent to <strong className="text-amber-500">{email}</strong> if that account exists.</p>
            <div className="mt-6">
              <Link to="/login" className="font-bold text-amber-600 dark:text-amber-400 hover:underline">Back to login</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ForgotPassword;

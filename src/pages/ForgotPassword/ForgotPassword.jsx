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
    <section className="min-h-screen flex items-center justify-center bg-slate-50 py-12">
      <div className="w-full max-w-md rounded-xl bg-white border border-slate-200 p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Forgot password</h1>
        <p className="mt-2 text-sm text-slate-500">Enter your account email and we'll send password reset instructions.</p>

        {!sent ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <div className="mt-2 relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-10 py-3 text-sm outline-none"
                />
              </div>
            </label>

            <div className="flex gap-3">
              <button className="flex-1 rounded-xl bg-indigo-600 text-white py-3 font-semibold">Send reset link</button>
              <Link to="/login" className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700">Back</Link>
            </div>
          </form>
        ) : (
          <div className="mt-6 text-sm text-slate-700">
            <p>A password reset link was sent to <strong>{email}</strong> if that account exists.</p>
            <div className="mt-4">
              <Link to="/login" className="text-indigo-600 font-medium">Back to login</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ForgotPassword;

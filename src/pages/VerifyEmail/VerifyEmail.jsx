import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { verifyEmailApi, resendVerificationApi } from "../../api/auth.api";
import { CheckCircle2, AlertCircle, RefreshCw, ArrowRight, Mail } from "lucide-react";
import toast from "react-hot-toast";

function VerifyEmail() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("verifying"); // "verifying" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");
  const [resendEmail, setResendEmail] = useState("");
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const calledRef = useRef(false);

  useEffect(() => {
    if (calledRef.current) return;
    calledRef.current = true;

    const verify = async () => {
      try {
        await verifyEmailApi(token);
        setStatus("success");
      } catch (err) {
        setStatus("error");
        setErrorMessage(
          err.response?.data?.message ||
            "Verification link is invalid or has expired."
        );
      }
    };

    if (token) {
      verify();
    } else {
      setStatus("error");
      setErrorMessage("No verification token found.");
    }
  }, [token]);

  // Auto-redirect countdown on success
  useEffect(() => {
    if (status !== "success") return;
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          navigate("/login");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [status, navigate]);

  const handleResend = async (e) => {
    e.preventDefault();
    if (!resendEmail) return;
    setResending(true);
    try {
      const res = await resendVerificationApi(resendEmail);
      toast.success(
        res.message || "Verification email resent! Please check your inbox and spam folder.",
        { duration: 6000 }
      );
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to resend email. Please check the address and try again."
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#fbfbfa] dark:bg-[#090b11] px-4 py-16 sm:px-6 lg:px-8 flex items-center justify-center transition-colors duration-300">
      <div className="w-full max-w-md">
        <div className="rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-8 sm:p-10 shadow-[0_18px_46px_rgba(0,0,0,0.08)] backdrop-blur-xl text-center">
          
          {/* VERIFYING STATE */}
          {status === "verifying" && (
            <div className="space-y-4 py-4">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400">
                <RefreshCw size={28} className="animate-spin" />
              </div>
              <h1 className="text-2xl font-extrabold text-stone-950 dark:text-white">
                Verifying Email
              </h1>
              <p className="text-sm text-stone-500 dark:text-slate-400">
                Confirming your verification link with DevTackle. Just a moment...
              </p>
            </div>
          )}

          {/* SUCCESS STATE */}
          {status === "success" && (
            <div className="space-y-4 py-2">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={32} />
              </div>
              <h1 className="text-2xl font-extrabold text-stone-950 dark:text-white">
                Email Verified!
              </h1>
              <p className="text-sm text-stone-500 dark:text-slate-400 leading-relaxed">
                Your DevTackle account is now fully verified. Redirecting you to login in{" "}
                <span className="font-bold text-amber-600 dark:text-amber-400">{countdown}s</span>...
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-sm font-bold text-stone-950 shadow-md shadow-amber-500/25 transition hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                >
                  Continue to Login
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* ERROR STATE */}
          {status === "error" && (
            <div className="space-y-4 py-2">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400">
                <AlertCircle size={32} />
              </div>
              <h1 className="text-2xl font-extrabold text-stone-950 dark:text-white">
                Verification Failed
              </h1>
              <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                {errorMessage}
              </p>
              
              <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-900/50 p-4 text-left space-y-3 mt-4">
                <p className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                  Need a new verification email?
                </p>
                <form onSubmit={handleResend} className="space-y-2">
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                    <input
                      type="email"
                      value={resendEmail}
                      onChange={(e) => setResendEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="h-10 w-full rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-9 pr-3 text-xs text-stone-900 dark:text-slate-100 outline-none focus:border-amber-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={resending || !resendEmail}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-2 text-xs transition disabled:opacity-50 cursor-pointer"
                  >
                    {resending ? (
                      <>
                        <RefreshCw size={12} className="animate-spin" />
                        Resending...
                      </>
                    ) : (
                      "Send New Verification Link"
                    )}
                  </button>
                </form>
              </div>

              <div className="pt-2">
                <Link
                  to="/login"
                  className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:text-amber-500 transition"
                >
                  &larr; Back to Login
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

export default VerifyEmail;
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
  Sparkles,
  Lock,
  Unlock,
  CheckCircle2,
  AlertTriangle,
  Target,
  Layers,
  CreditCard,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import {
  getProblemAiSummaryApi,
  getProblemAiHintApi,
} from "../../../api/aiApi/ai.api";
import {
  createHintOrderApi,
  verifyPaymentApi,
} from "../../../api/paymentsApi/payment.api";
import MarkdownRenderer from "../../../components/MarkdownRenderer/MarkdownRenderer";
import { useAuth } from "../../../context/useAuth";

/**
 * Dynamically loads Razorpay checkout script if not already present
 */
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function AICopilotCard({
  problem,
  currentUserId,
  onUnlockSuccess,
}) {
  const { user } = useAuth();
  const [summary, setSummary] = useState(problem?.aiSummary || null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);

  const [isUnlocked, setIsUnlocked] = useState(Boolean(problem?.hasUnlockedHint));
  const [hint, setHint] = useState(problem?.aiHint || null);
  const [isLoadingHint, setIsLoadingHint] = useState(false);
  const [hintError, setHintError] = useState("");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const fetchHint = async () => {
    if (!problem?._id) return;
    setIsLoadingHint(true);
    setHintError("");
    try {
      const res = await getProblemAiHintApi(problem._id);
      if (res?.data) {
        setHint(res.data);
      } else {
        setHintError("Could not load the AI hint. Please try again.");
      }
    } catch (err) {
      console.warn("Could not fetch unlocked AI hint:", err);
      setHintError(
        err?.response?.data?.message ||
          "The AI service is temporarily unavailable. Please try again in a moment."
      );
    } finally {
      setIsLoadingHint(false);
    }
  };

  // Auto-fetch summary if not yet populated
  useEffect(() => {
    if (problem?._id && (!summary || !summary.goal)) {
      setIsLoadingSummary(true);
      getProblemAiSummaryApi(problem._id)
        .then((res) => {
          if (res?.data) {
            setSummary(res.data);
          }
        })
        .catch((err) => {
          console.warn("Could not fetch AI summary:", err);
        })
        .finally(() => {
          setIsLoadingSummary(false);
        });
    }
  }, [problem?._id]);

  // If already marked as unlocked, load full hint if not in payload
  useEffect(() => {
    if (problem?._id && isUnlocked && (!hint || !hint.steps?.length)) {
      setIsLoadingHint(true);
      setHintError("");
      getProblemAiHintApi(problem._id)
        .then((res) => {
          if (res?.data) {
            setHint(res.data);
          } else {
            setHintError("Could not load the AI hint. Please try again.");
          }
        })
        .catch((err) => {
          console.warn("Could not fetch unlocked AI hint:", err);
          setHintError(
            err?.response?.data?.message ||
              "The AI service is temporarily unavailable. Please try again in a moment."
          );
        })
        .finally(() => {
          setIsLoadingHint(false);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problem?._id, isUnlocked]);

  useEffect(() => {
    if (problem?.hasUnlockedHint !== undefined) {
      setIsUnlocked(Boolean(problem.hasUnlockedHint));
    }
  }, [problem?.hasUnlockedHint]);

  // After a verification response error, check whether the backend already
  // unlocked the hint (e.g. payment verified but AI generation temporarily
  // failed with 503). If so, show the unlocked state instead of an error.
  const syncUnlockedHint = async () => {
    try {
      const res = await getProblemAiHintApi(problem._id);
      if (res?.data) {
        setHint(res.data);
        setIsUnlocked(true);
        if (onUnlockSuccess) onUnlockSuccess(res.data);
        return true;
      }
    } catch {
      // Not unlocked yet
    }
    return false;
  };

  // Handle Unlock using Razorpay (₹19)
  const handleUnlockWithPayment = async () => {
    if (!currentUserId) {
      toast.error("Please log in to unlock AI debugging hints!");
      return;
    }

    try {
      setIsProcessingPayment(true);
      const orderRes = await createHintOrderApi(problem._id);

      if (!orderRes?.success || !orderRes?.data) {
        throw new Error(orderRes?.message || "Failed to initiate payment.");
      }

      const { orderId, amount, currency, keyId, isMock } = orderRes.data;

      // Handle Mock Sandbox Mode (for test/local environment when keys are pending)
      if (isMock) {
        toast.loading("Processing Sandbox Payment (₹19)...", { id: "razorpay_mock" });
        try {
          const verifyRes = await verifyPaymentApi({
            orderId,
            paymentId: `pay_mock_${Date.now()}`,
            signature: "sandbox_simulated_signature",
            problemId: problem._id,
          });

          toast.dismiss("razorpay_mock");
          if (verifyRes?.data) {
            setHint(verifyRes.data);
            setIsUnlocked(true);
            toast.success("Payment verified! AI Debug Hint unlocked.");
            if (onUnlockSuccess) onUnlockSuccess(verifyRes.data);
          }
        } catch (verifyErr) {
          toast.dismiss("razorpay_mock");
          const synced = await syncUnlockedHint();
          if (synced) {
            toast.success("Payment verified! AI Debug Hint unlocked.");
          } else {
            toast.error(
              verifyErr.response?.data?.message || "Payment verification failed."
            );
          }
        }
        return;
      }

      // Live / Test Mode with Razorpay Checkout Script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Razorpay payment gateway failed to load. Please check your internet connection.");
      }

      const logoUrl =
        typeof window !== "undefined" && window.location.origin.includes("devtackle.in")
          ? `${window.location.origin}/logo.png`
          : "https://www.devtackle.in/logo.png";

      const options = {
        key: keyId,
        amount,
        currency: currency || "INR",
        name: "DevTackle",
        description: `Unlock AI Debug Blueprint for "${problem.title?.slice(0, 32) || "Problem"}..."`,
        image: logoUrl,
        order_id: orderId,
        prefill: {
          name: user?.name || user?.username || "DevTackle Member",
          email: user?.email || "",
          contact: user?.phone || user?.phoneNumber || "",
          method: "upi",
        },
        notes: {
          problemId: String(problem._id),
          problemTitle: problem.title || "",
          feature: "AI Debug Blueprint",
          platform: "DevTackle",
        },
        theme: {
          color: "#d97706",
          backdrop_color: "#0f1420",
        },
        checkout: {
          method: {
            upi: true,
            card: true,
            netbanking: true,
            wallet: true,
          },
        },
        modal: {
          confirm_close: true,
          ondismiss: () => {
            toast("Payment cancelled.", { icon: "ℹ️" });
          },
        },
        handler: async (response) => {
          try {
            toast.loading("Verifying payment signature with backend...", { id: "rzp_verify" });
            const verifyRes = await verifyPaymentApi({
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
              problemId: problem._id,
            });
            toast.dismiss("rzp_verify");

            if (verifyRes?.data) {
              setHint(verifyRes.data);
              setIsUnlocked(true);
              toast.success("Payment confirmed! AI Debug Hint Unlocked.");
              if (onUnlockSuccess) onUnlockSuccess(verifyRes.data);
            }
          } catch (verifyErr) {
            toast.dismiss("rzp_verify");
            const synced = await syncUnlockedHint();
            if (synced) {
              toast.success("Payment confirmed! AI Debug Hint unlocked.");
            } else {
              toast.error(verifyErr.response?.data?.message || "Payment verification failed.");
            }
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error(err.message || "Failed to process payment.");
    } finally {
      setIsProcessingPayment(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-stone-200/90 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 shadow-sm transition-colors duration-200">
      {/* =========================================================================
          HEADER BAR
      ========================================================================= */}
      <div className="flex items-center justify-between border-b border-stone-200/80 dark:border-slate-800/80 bg-stone-50/60 dark:bg-slate-900/40 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 via-orange-500/15 to-amber-500/10 border border-amber-500/30 text-amber-500 dark:text-amber-400 shadow-sm">
            <Sparkles size={19} className="stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-stone-900 dark:text-white">
                DevTackle AI Copilot
              </h2>
              <span className="rounded-full bg-amber-500/10 dark:bg-amber-500/20 border border-amber-500/25 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Gemini 3.6 Flash
              </span>
            </div>
            <p className="text-xs text-stone-500 dark:text-slate-400">
              Instant diagnostic summary & step-by-step debugging blueprint
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* =========================================================================
            SECTION 1: FREE AI QUICK SUMMARY (TL;DR)
        ========================================================================= */}
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
              <Layers size={14} className="text-amber-500 dark:text-amber-400" />
              Quick Summary & Tech Stack (Free)
            </h3>
            {isLoadingSummary && (
              <span className="flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 animate-pulse">
                <Loader2 size={13} className="animate-spin" />
                Analyzing problem...
              </span>
            )}
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {/* Target Objective */}
            <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-stone-50/70 dark:bg-slate-900/50 p-4 transition-colors">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <Target size={14} />
                Target Objective
              </div>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-slate-300">
                {summary?.goal ||
                  (isLoadingSummary
                    ? "Generating technical goal..."
                    : `Diagnose and resolve issues affecting ${problem?.title || "this problem"}.`)}
              </p>
            </div>

            {/* Diagnosed Root Cause */}
            <div className="rounded-2xl border border-rose-200/80 dark:border-rose-500/20 bg-rose-50/60 dark:bg-rose-950/20 p-4 transition-colors">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                <AlertTriangle size={14} />
                Diagnosed Root Cause / Error
              </div>
              <p className="mt-2 text-xs sm:text-sm font-mono leading-relaxed text-rose-900 dark:text-rose-200">
                {summary?.error ||
                  (isLoadingSummary
                    ? "Scanning logs and stack traces..."
                    : "Execution failure or runtime exception during execution.")}
              </p>
            </div>
          </div>

          {/* Detected Tech Stack */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-stone-500 dark:text-slate-400 mr-1">Detected Stack:</span>
            {summary?.techStack && summary.techStack.length > 0 ? (
              summary.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-2.5 py-1 text-xs font-semibold font-mono text-stone-700 dark:text-amber-300 shadow-xs"
                >
                  #{tech}
                </span>
              ))
            ) : (
              (problem?.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-2.5 py-1 text-xs font-semibold font-mono text-stone-700 dark:text-amber-300 shadow-xs"
                >
                  #{tag}
                </span>
              ))
            )}
          </div>
        </div>

        {/* =========================================================================
            DIVIDER
        ========================================================================= */}
        <div className="border-t border-stone-200/80 dark:border-slate-800/80" />

        {/* =========================================================================
            SECTION 2: PRO AI STEP-BY-STEP DEBUG HINT (PAYWALLED)
        ========================================================================= */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-stone-500 dark:text-slate-400">
              {isUnlocked ? (
                <>
                  <Unlock size={14} className="text-emerald-500 dark:text-emerald-400" />
                  Step-by-Step Debug Blueprint & Code Fix
                </>
              ) : (
                <>
                  <Lock size={14} className="text-amber-500 dark:text-amber-400" />
                  Pro Step-by-Step Debug Blueprint
                </>
              )}
            </h3>

            {/* Lock / Unlock Badge strictly on the hint section */}
            {isUnlocked ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={13} />
                Unlocked
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                <Lock size={12} />
                Locked (₹19)
              </span>
            )}
          </div>

          {/* -------------------------------------------------------------
              UNLOCKED STATE: SHOW STEP-BY-STEP & CODE FIX
          ------------------------------------------------------------- */}
          {isUnlocked ? (
            <div className="space-y-4">
              {isLoadingHint ? (
                <div className="flex flex-col items-center justify-center py-10 text-stone-500 dark:text-slate-400">
                  <Loader2 size={28} className="animate-spin text-amber-500 mb-2" />
                  <p className="text-sm font-medium">Synthesizing step-by-step fix...</p>
                </div>
              ) : !hint ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/5 px-4 py-8 text-center">
                  <AlertTriangle size={22} className="text-amber-500" />
                  <p className="max-w-md text-xs leading-6 text-stone-700 dark:text-slate-300 sm:text-sm">
                    {hintError ||
                      "The AI hint is not available right now. Your unlock is saved — please try again."}
                  </p>
                  <button
                    type="button"
                    onClick={fetchHint}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-stone-950 transition hover:bg-amber-400"
                  >
                    <Sparkles size={14} />
                    Retry generating hint
                  </button>
                </div>
              ) : (
                <>
                  {/* Steps Checklist */}
                  <div className="rounded-2xl border border-stone-200/80 dark:border-slate-800/80 bg-stone-50/70 dark:bg-slate-900/50 p-4 sm:p-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-3.5">
                      Actionable Debug Steps:
                    </h4>
                    <div className="space-y-3 text-xs leading-6 text-stone-700 dark:text-slate-200 sm:text-sm">
                      {hint.steps?.map((step, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-[11px] font-bold text-amber-600 dark:text-amber-400 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{step.replace(/^\d+\.\s*/, "")}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Code Fix with Syntax Highlighter & Copy Button */}
                  {hint.codeFix && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Recommended Code Fix:
                      </h4>
                      <MarkdownRenderer
                        content={`\`\`\`javascript\n${hint.codeFix}\n\`\`\``}
                      />
                    </div>
                  )}

                  {/* Pro Tip / Best Practice */}
                  {hint.explanation && (
                    <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 dark:bg-amber-500/10 p-4 text-xs leading-6 text-stone-700 dark:text-amber-200/90 sm:text-sm">
                      <strong className="text-amber-700 dark:text-amber-400 font-bold block mb-1">
                        💡 Architect Pro-Tip:
                      </strong>
                      {hint.explanation}
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            /* -------------------------------------------------------------
               LOCKED STATE: PAYWALL CARD WITH BLUR & RAZORPAY
            ------------------------------------------------------------- */
            <div className="relative overflow-hidden rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-gradient-to-b from-amber-500/5 via-stone-50/50 to-white dark:from-amber-500/10 dark:via-slate-900/40 dark:to-[#0b0f19] p-6 text-center sm:p-8 shadow-xs">
              {/* Subtle background glow */}
              <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 h-36 w-72 rounded-full bg-amber-500/10 blur-3xl" />

              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 via-orange-500/20 to-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 shadow-sm mb-4">
                <Lock size={26} />
              </div>

              <h4 className="text-lg font-extrabold text-stone-900 dark:text-white sm:text-xl">
                Unlock Step-by-Step AI Debug Blueprint
              </h4>
              <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-stone-600 dark:text-slate-400 sm:text-sm">
                Get an actionable 4-step checklist, line-by-line failure diagnosis, and
                copy-pasteable verified code fix tailored to this exact problem.
              </p>

              {/* Preview Feature List */}
              <div className="mx-auto my-5 max-w-md rounded-2xl border border-stone-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-4 text-left text-xs sm:text-sm text-stone-700 dark:text-slate-300 space-y-2 shadow-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-amber-500 dark:text-amber-400 shrink-0" />
                  <span>Step-by-step root cause diagnostic walkthrough</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-amber-500 dark:text-amber-400 shrink-0" />
                  <span>Production-ready code fix with syntax highlighting & 1-click copy</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-amber-500 dark:text-amber-400 shrink-0" />
                  <span>Defensive best-practices to prevent production recurrence</span>
                </div>
              </div>

              {/* Action Button: Razorpay Unlock for ₹19 */}
              <div className="flex items-center justify-center mt-6">
                <button
                  type="button"
                  onClick={handleUnlockWithPayment}
                  disabled={isProcessingPayment}
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-8 py-3.5 text-sm font-bold text-stone-950 shadow-md shadow-amber-500/25 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-amber-500/35 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessingPayment ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Opening Razorpay Checkout...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard size={16} />
                      <span>Unlock with Razorpay (₹19)</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-col items-center justify-center gap-1.5 text-center">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-stone-600 dark:text-slate-300">
                  <ShieldCheck size={13} className="text-emerald-500 dark:text-emerald-400" />
                  <span>Secured by Razorpay • Instant access • 100% money-back guarantee</span>
                </div>
                <div className="text-[10.5px] text-stone-500 dark:text-slate-400 tracking-wide font-normal">
                  UPI (GPay • PhonePe • Paytm • QR Code) • Cards • Netbanking • Wallets • Pay Later
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

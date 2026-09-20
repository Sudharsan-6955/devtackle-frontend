import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { useAuth } from "../../context/useAuth";
import { setToken, setStoredUser } from "../../utils/tokenStorage";
import { getMeApi } from "../../api/user.api";

export default function OAuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const processed = useRef(false);

  useEffect(() => {
    if (processed.current) return;
    processed.current = true;

    const token = searchParams.get("token");
    const error = searchParams.get("error");

    if (error) {
      toast.error(decodeURIComponent(error) || "Social login was canceled or failed.");
      navigate("/login", { replace: true });
      return;
    }

    if (!token) {
      toast.error("Authentication token missing. Please try again.");
      navigate("/login", { replace: true });
      return;
    }

    const completeLogin = async () => {
      try {
        // Save access token
        setToken(token);

        // Fetch user profile from backend
        const res = await getMeApi();
        const userData = res?.user || res;

        // Update auth state and local storage with clean user object
        setUser(userData);
        setStoredUser(userData);

        const setupParam =
          searchParams.get("setupUsername") === "true" ||
          searchParams.get("isNew") === "true";

        const needsUsernameSetup =
          setupParam ||
          userData?.isUsernameSet === false ||
          !userData?.username ||
          userData.username.startsWith("user_");

        if (needsUsernameSetup) {
          toast.success(
            `Welcome to DevTackle, ${userData?.name || "Developer"}! Please choose your username.`,
            { duration: 4500 }
          );
          navigate("/set-username", { replace: true });
        } else {
          toast.success(`Welcome back, ${userData?.name || "Developer"}! 👋`, {
            duration: 4000,
          });
          navigate("/explore", { replace: true });
        }
      } catch (err) {
        console.error("OAuth completion error:", err);
        toast.error("Failed to complete login. Please try again.");
        navigate("/login", { replace: true });
      }
    };

    completeLogin();
  }, [searchParams, navigate, setUser]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fbfbfa] dark:bg-[#090b11] px-4">
      <div className="text-center space-y-4 rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#0f1420]/95 p-8 shadow-xl backdrop-blur-xl max-w-sm w-full">
        <div className="relative flex items-center justify-center">
          <div className="h-14 w-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 animate-pulse">
            <Loader2 className="h-7 w-7 animate-spin" />
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-stone-950 dark:text-white">
            Authenticating...
          </h2>
          <p className="text-xs text-stone-500 dark:text-slate-400">
            Securely syncing your account with DevTackle
          </p>
        </div>
      </div>
    </div>
  );
}

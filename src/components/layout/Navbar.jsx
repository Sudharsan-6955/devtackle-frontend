import { useState } from "react";
import { Link } from "react-router-dom";
import { LogIn, UserPlus, Bell } from "lucide-react";

import Logo from "../common/Logo";
import ThemeToggle from "../common/ThemeToggle";
import StreakBadge from "../common/StreakBadge";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import { useAuth } from "../../context/useAuth";
import { useNotifications } from "../../pages/Notifications/hooks/useNotifications";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const {
    user,
    authInitializing,
  } = useAuth();

  const { unreadCount: unreadNotificationCount } = useNotifications(
    Boolean(user) && !authInitializing
  );

  const openMenu = () => setIsOpen(true);
  const closeMenu = () => setIsOpen(false);

  const initials =
    (user?.username || user?.name || "U")?.trim()?.charAt(0)?.toUpperCase() || "U";

  const avatarUrl =
    user?.avatar?.url || (typeof user?.avatar === "string" ? user.avatar : null);

  const showAuthenticatedUI =
    !authInitializing && Boolean(user);

  const showGuestUI =
    !authInitializing && !user;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-[0_1px_3px_rgba(15,23,42,0.03)] dark:border-slate-800/80 dark:bg-[#0c101a]/85 dark:shadow-[0_1px_15px_rgba(0,0,0,0.5)] transition-colors duration-300">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* LOGO */}

          <Logo />

          {/* DESKTOP NAVIGATION */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {showAuthenticatedUI ? <NavLinks /> : null}
          </nav>

          {/* DESKTOP RIGHT SIDE */}

          <div className="hidden min-w-[210px] items-center justify-end gap-2.5 md:flex">
            {/* THEME TOGGLE */}
            <ThemeToggle />

            {authInitializing ? (
              <div
                aria-hidden="true"
                className="flex items-center gap-2"
              >
                <span className="h-9 w-16 rounded-full bg-slate-100 dark:bg-slate-800 animate-pulse" />
                <span className="h-9 w-24 rounded-full bg-slate-100 dark:bg-slate-800 animate-pulse" />
              </div>
            ) : showAuthenticatedUI ? (
              <>
                {/* STREAK BADGE */}
                <StreakBadge />

                {/* NOTIFICATIONS */}

                <Link
                  to="/notifications"
                  aria-label={
                    unreadNotificationCount > 0
                      ? `Notifications, ${unreadNotificationCount} unread`
                      : "Notifications"
                  }
                  className="relative flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors duration-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-amber-500 dark:hover:text-amber-400 cursor-pointer"
                >
                  <Bell size={17} />

                  {unreadNotificationCount > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900"
                    />
                  )}
                </Link>

                {/* PROFILE */}

                <Link
                  to="/profile"
                  title={user?.username ? `@${user.username}` : (user?.name || "Profile")}
                  aria-label={`Profile: ${user?.username ? `@${user.username}` : (user?.name || "Profile")}`}
                  className="group flex items-center gap-2 rounded-full p-0.5 text-sm font-medium transition-all duration-200 hover:ring-2 hover:ring-amber-500/50 cursor-pointer"
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={user?.username ? `@${user.username}` : (user?.name || "Profile")}
                      className="h-8 w-8 rounded-full object-cover ring-1 ring-amber-500/30 shadow-sm"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        if (e.currentTarget.nextElementSibling) {
                          e.currentTarget.nextElementSibling.classList.remove("hidden");
                        }
                      }}
                    />
                  ) : null}

                  <div
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-600 text-xs font-bold text-stone-950 shadow-sm ${
                      avatarUrl ? "hidden" : ""
                    }`}
                  >
                    {initials}
                  </div>
                </Link>
              </>
            ) : showGuestUI ? (
              <>
                {/* LOGIN */}

                <Link
                  to="/login"
                  className="flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors duration-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-amber-600 dark:hover:text-amber-400"
                >
                  <LogIn size={17} />
                  Login
                </Link>

                {/* REGISTER */}

                <Link
                  to="/register"
                  className="flex h-9 items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-4.5 text-sm font-bold text-stone-950 shadow-[0_4px_14px_rgba(245,158,11,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(245,158,11,0.5)]"
                >
                  <UserPlus size={17} />
                  Get Started
                </Link>
              </>
            ) : null}
          </div>

          {/* MOBILE ACTIONS */}

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />

            <button
              type="button"
              onClick={openMenu}
              aria-label="Open menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 shadow-sm transition-[transform,border-color,color] duration-200 hover:border-amber-400 dark:hover:border-amber-500/50 hover:text-amber-500 active:scale-[0.96]"
            >
              <span
                aria-hidden="true"
                className="flex flex-col gap-1"
              >
                <span className="h-0.5 w-4 rounded-full bg-slate-900 dark:bg-slate-100" />
                <span className="h-0.5 w-4 rounded-full bg-slate-900 dark:bg-slate-100" />
                <span className="h-0.5 w-4 rounded-full bg-slate-900 dark:bg-slate-100" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isOpen}
        closeMenu={closeMenu}
      />
    </>
  );
};

export default Navbar;
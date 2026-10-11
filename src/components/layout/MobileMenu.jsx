import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  X,
  LogIn,
  UserPlus,
  Bell,
  Home,
  Compass,
  Code2,
  Bookmark,
} from "lucide-react";

import { useAuth } from "../../context/useAuth";
import ThemeToggle from "../common/ThemeToggle";

const MobileMenu = ({ isOpen, closeMenu }) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* =====================================================
          OVERLAY
      ===================================================== */}

      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[2px] transition-[opacity,visibility] duration-300 md:hidden ${isOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
          }`}
      />

      {/* =====================================================
          MOBILE DRAWER
      ===================================================== */}

      <aside
        id="mobile-navigation"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 right-0 z-50 w-[78px] border-l border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0c101a]/95 shadow-[-20px_0_70px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-transform duration-300 ease-out md:hidden ${isOpen
            ? "translate-x-0"
            : "translate-x-full"
          }`}
      >
        <div className="flex h-full flex-col">

          {/* =================================================
              HEADER
          ================================================= */}

          <div className="flex flex-col items-center gap-3 border-b border-slate-200/80 dark:border-slate-800/80 px-3 py-4">
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              title="Close"
              className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 shadow-sm transition-[transform,border-color,background-color,color] duration-200 hover:border-amber-400 dark:hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-500 active:scale-95"
            >
              <X size={18} />
            </button>

            <ThemeToggle />
          </div>

          {/* =================================================
              MAIN NAVIGATION
          ================================================= */}

          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-3 py-5"
          >
            <MobileIconNavigation
              closeMenu={closeMenu}
            />
          </nav>

          {/* =================================================
              BOTTOM ACTIONS
          ================================================= */}

          <div className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-[#090b11]/80 px-3 py-4">
            <MobileBottomActions
              closeMenu={closeMenu}
            />
          </div>
        </div>
      </aside>
    </>
  );
};

export default MobileMenu;


/* =========================================================
   MOBILE ICON NAVIGATION
========================================================= */

function MobileIconNavigation({ closeMenu }) {
  const {
    user,
    authInitializing,
  } = useAuth();

  return (
    <div className="flex flex-col items-center gap-4">

      {/* HOME */}

      <MobileIconLink
        to="/"
        icon={Home}
        label="Home"
        closeMenu={closeMenu}
      />

      {/* EXPLORE */}

      <MobileIconLink
        to="/explore"
        icon={Compass}
        label="Explore"
        closeMenu={closeMenu}
      />

      {/* CREATE PROBLEM */}

      {!authInitializing && user && (
        <MobileIconLink
          to="/problems/new"
          icon={Code2}
          label="Create Problem"
          closeMenu={closeMenu}
        />
      )}

      {/* BOOKMARKS */}

      {!authInitializing && user && (
        <MobileIconLink
          to="/bookmarks"
          icon={Bookmark}
          label="Bookmarks"
          closeMenu={closeMenu}
        />
      )}
    </div>
  );
}


/* =========================================================
   ICON NAV ITEM
========================================================= */

function MobileIconLink({
  to,
  icon: Icon,
  label,
  closeMenu,
}) {
  const location = useLocation();

  const isHome = to === "/";

  const isActive = isHome
    ? location.pathname === "/"
    : location.pathname === to ||
    location.pathname.startsWith(`${to}/`);

  return (
    <Link
      to={to}
      onClick={closeMenu}
      aria-label={label}
      title={label}
      className="group relative"
    >
      <div
        className={`grid h-11 w-11 place-items-center rounded-2xl transition-[transform,background-color,color,box-shadow] duration-200 ${isActive
            ? "bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/25 font-bold"
            : "bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:bg-amber-500/10 hover:text-amber-500 active:scale-95"
          }`}
      >
        <Icon
          size={19}
          strokeWidth={isActive ? 2.5 : 2}
        />
      </div>

      {/* Tooltip */}

      <span className="pointer-events-none absolute right-[calc(100%+10px)] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        {label}
      </span>
    </Link>
  );
}


/* =========================================================
   BOTTOM ACTIONS
========================================================= */

function MobileBottomActions({ closeMenu }) {
  const {
    user,
    authInitializing,
  } = useAuth();

  /* ---------------------------------------------------------
     AUTH INITIALIZING
  --------------------------------------------------------- */

  if (authInitializing) {
    return (
      <div
        aria-hidden="true"
        className="flex flex-col items-center gap-3"
      >
        <span className="h-11 w-11 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
        <span className="h-11 w-11 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
      </div>
    );
  }

  /* ---------------------------------------------------------
     LOGGED OUT
  --------------------------------------------------------- */

  if (!user) {
    return (
      <div className="flex flex-col items-center gap-3">

        {/* LOGIN */}

        <Link
          to="/login"
          onClick={closeMenu}
          aria-label="Login"
          title="Login"
          className="group relative"
        >
          <div className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 shadow-sm transition-[transform,border-color,background-color,color] duration-200 hover:border-amber-400 dark:hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-500 active:scale-95">
            <LogIn size={18} />
          </div>

          <span className="pointer-events-none absolute right-[calc(100%+10px)] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
            Login
          </span>
        </Link>

        {/* REGISTER */}

        <Link
          to="/register"
          onClick={closeMenu}
          aria-label="Get Started"
          title="Get Started"
          className="group relative"
        >
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 text-stone-950 font-bold shadow-lg shadow-amber-500/25 transition-[transform] duration-200 hover:scale-105 active:scale-95">
            <UserPlus size={18} />
          </div>

          <span className="pointer-events-none absolute right-[calc(100%+10px)] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
            Get Started
          </span>
        </Link>
      </div>
    );
  }

  /* ---------------------------------------------------------
     LOGGED IN
  --------------------------------------------------------- */

  return (
    <div className="flex flex-col items-center gap-4">

      {/* NOTIFICATIONS */}

      <MobileNotificationIcon
        closeMenu={closeMenu}
      />

      {/* PROFILE */}

      <MobileProfileIcon
        user={user}
        closeMenu={closeMenu}
      />
    </div>
  );
}


/* =========================================================
   NOTIFICATION ICON
========================================================= */

function MobileNotificationIcon({ closeMenu }) {
  const location = useLocation();

  const isActive =
    location.pathname === "/notifications" ||
    location.pathname.startsWith("/notifications/");

  return (
    <Link
      to="/notifications"
      onClick={closeMenu}
      aria-label="Notifications"
      title="Notifications"
      className="group relative"
    >
      <div
        className={`grid h-11 w-11 place-items-center rounded-2xl transition-[transform,background-color,color,box-shadow] duration-200 ${isActive
            ? "bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/25 font-bold"
            : "bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:bg-amber-500/10 hover:text-amber-500 active:scale-95"
          }`}
      >
        <Bell
          size={19}
          strokeWidth={isActive ? 2.5 : 2}
        />
      </div>

      {/* Tooltip */}

      <span className="pointer-events-none absolute right-[calc(100%+10px)] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        Notifications
      </span>
    </Link>
  );
}


/* =========================================================
   PROFILE AVATAR
========================================================= */

function MobileProfileIcon({
  user,
  closeMenu,
}) {
  const location = useLocation();

  const isActive =
    location.pathname === "/profile" ||
    location.pathname.startsWith("/profile/");

  const initials =
    (user?.username || user?.name || "U")?.trim()?.charAt(0)?.toUpperCase() || "U";

  const avatarUrl =
    user?.avatar?.url || (typeof user?.avatar === "string" ? user.avatar : null);

  return (
    <Link
      to="/profile"
      onClick={closeMenu}
      aria-label="Profile"
      title={user?.username ? `@${user.username}` : "Profile"}
      className="group relative cursor-pointer"
    >
      <div
        className={`rounded-2xl p-[2px] transition-[background-color,box-shadow] duration-200 ${isActive
            ? "bg-amber-500 shadow-lg shadow-amber-500/25"
            : "bg-slate-200 dark:bg-slate-800 hover:bg-amber-500/30"
          }`}
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={user?.username ? `@${user.username}` : (user?.name || "Profile")}
            width="40"
            height="40"
            decoding="async"
            className="h-10 w-10 rounded-[14px] object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              if (e.currentTarget.nextElementSibling) {
                e.currentTarget.nextElementSibling.classList.remove("hidden");
              }
            }}
          />
        ) : null}

        <div
          className={`grid h-10 w-10 place-items-center rounded-[14px] bg-gradient-to-br from-amber-500 to-orange-500 text-xs font-bold text-stone-950 ${
            avatarUrl ? "hidden" : ""
          }`}
        >
          {initials}
        </div>
      </div>

      {/* Tooltip */}

      <span className="pointer-events-none absolute right-[calc(100%+10px)] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        Profile
      </span>
    </Link>
  );
}
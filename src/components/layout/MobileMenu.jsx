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
        className={`fixed inset-y-0 right-0 z-50 w-[78px] border-l border-slate-200/80 bg-white/95 shadow-[-20px_0_70px_rgba(15,23,42,0.18)] backdrop-blur-xl transition-transform duration-300 ease-out md:hidden ${isOpen
            ? "translate-x-0"
            : "translate-x-full"
          }`}
      >
        <div className="flex h-full flex-col">

          {/* =================================================
              HEADER
          ================================================= */}

          <div className="flex flex-col items-center border-b border-slate-200/80 px-3 py-4">
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              title="Close"
              className="mt-4 grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition-[transform,border-color,background-color,color] duration-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95"
            >
              <X size={18} />
            </button>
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

          <div className="border-t border-slate-200/80 bg-slate-50/80 px-3 py-4">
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
            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
            : "bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95"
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
        <span className="h-11 w-11 rounded-2xl bg-slate-100" />
        <span className="h-11 w-11 rounded-2xl bg-slate-100" />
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
          <div className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-200 bg-white text-slate-500 shadow-sm transition-[transform,border-color,background-color,color] duration-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95">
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
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200 transition-[transform] duration-200 hover:scale-105 active:scale-95">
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
            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
            : "bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95"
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
    user?.name
      ?.trim()
      ?.split(/\s+/)
      ?.map((word) => word[0])
      ?.join("")
      ?.slice(0, 2)
      ?.toUpperCase() || "ME";

  return (
    <Link
      to="/profile"
      onClick={closeMenu}
      aria-label="Profile"
      title="Profile"
      className="group relative"
    >
      <div
        className={`rounded-2xl p-[2px] transition-[background-color,box-shadow] duration-200 ${isActive
            ? "bg-indigo-600 shadow-lg shadow-indigo-200"
            : "bg-slate-200 hover:bg-indigo-200"
          }`}
      >
        {user?.avatar?.url ? (
          <img
            src={user.avatar.url}
            alt={user.name || user.username}
            width="40"
            height="40"
            decoding="async"
            className="h-10 w-10 rounded-[14px] object-cover"
          />
        ) : (
          <div className="grid h-10 w-10 place-items-center rounded-[14px] bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold text-white">
            {initials}
          </div>
        )}
      </div>

      {/* Tooltip */}

      <span className="pointer-events-none absolute right-[calc(100%+10px)] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        Profile
      </span>
    </Link>
  );
}
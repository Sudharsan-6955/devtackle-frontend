import { useState } from "react";
import { Link } from "react-router-dom";
import { LogIn, UserPlus, Bell } from "lucide-react";

import Logo from "../common/Logo";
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
    user?.name?.trim()?.charAt(0)?.toUpperCase() || "";

  const showAuthenticatedUI =
    !authInitializing && Boolean(user);

  const showGuestUI =
    !authInitializing && !user;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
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

          <div className="hidden min-w-[190px] items-center justify-end gap-2 md:flex">
            {authInitializing ? (
              <div
                aria-hidden="true"
                className="flex items-center gap-2"
              >
                <span className="h-9 w-16 rounded-full bg-slate-100" />
                <span className="h-9 w-24 rounded-full bg-slate-100" />
              </div>
            ) : showAuthenticatedUI ? (
              <>
                {/* NOTIFICATIONS */}

                <Link
                  to="/notifications"
                  aria-label={
                    unreadNotificationCount > 0
                      ? `Notifications, ${unreadNotificationCount} unread`
                      : "Notifications"
                  }
                  className="relative flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-700 transition-colors duration-200 hover:bg-slate-100 hover:text-indigo-600"
                >
                  <Bell size={17} />

                  {unreadNotificationCount > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_0_2px_white]"
                    />
                  )}
                </Link>

                {/* PROFILE */}

                <Link
                  to="/profile"
                  title={user.name}
                  aria-label={`Profile: ${user.name}`}
                  className="flex items-center gap-2 rounded-full px-2 text-sm font-medium text-slate-700 transition-colors duration-200 hover:bg-slate-100"
                >
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                    {initials}
                  </div>
                </Link>
              </>
            ) : showGuestUI ? (
              <>
                {/* LOGIN */}

                <Link
                  to="/login"
                  className="flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-700 transition-colors duration-200 hover:bg-slate-100 hover:text-indigo-600"
                >
                  <LogIn size={17} />
                  Login
                </Link>

                {/* REGISTER */}

                <Link
                  to="/register"
                  className="flex h-9 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 text-sm font-semibold text-white shadow-md transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <UserPlus size={17} />
                  Get Started
                </Link>
              </>
            ) : null}
          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm transition-[transform,border-color,color] duration-200 hover:border-indigo-200 hover:text-indigo-600 active:scale-[0.96] md:hidden"
          >
            <span
              aria-hidden="true"
              className="flex flex-col gap-1"
            >
              <span className="h-0.5 w-4 rounded-full bg-slate-900" />
              <span className="h-0.5 w-4 rounded-full bg-slate-900" />
              <span className="h-0.5 w-4 rounded-full bg-slate-900" />
            </span>
          </button>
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
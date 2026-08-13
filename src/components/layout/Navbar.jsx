import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { LogIn, UserPlus, Bell } from "lucide-react";
import { motion } from "framer-motion";

import Logo from "../common/Logo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../pages/Notifications/hooks/useNotifications";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { user } = useAuth();

  const {
    unreadCount: unreadNotificationCount,
  } = useNotifications(Boolean(user));

  const openMenu = () => setIsOpen(true);
  const closeMenu = () => setIsOpen(false);

  const initials = useMemo(
    () => (user?.name ? user.name[0].toUpperCase() : ""),
    [user]
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {user ? <NavLinks /> : null}
          </nav>

          {/* Desktop Right Side */}
          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <>
                {/* Notifications */}
                <Link
                  to="/notifications"
                  className="relative flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
                  aria-label="Notifications"
                >
                  <Bell size={17} />

                  {unreadNotificationCount > 0 && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_0_2px_white]"
                      animate={{
                        opacity: [1, 0.45, 1],
                        scale: [1, 1.08, 1],
                      }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  <span className="sr-only">
                    Notifications
                  </span>
                </Link>

                {/* Profile */}
                <div className="flex items-center gap-3">
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 rounded-full px-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    title={user.name}
                  >
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                      {initials}
                    </div>
                  </Link>
                </div>
              </>
            ) : (
              <>
                {/* Login */}
                <Link
                  to="/login"
                  className="flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600"
                >
                  <LogIn size={17} />
                  Login
                </Link>

                {/* Register */}
                <Link
                  to="/register"
                  className="flex h-9 items-center gap-2 rounded-full bg-linear-to-r from-indigo-600 to-violet-600 px-4 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <UserPlus size={17} />
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600 md:hidden"
          >
            <span className="flex flex-col gap-1">
              <span className="h-0.5 w-4 rounded-full bg-slate-900" />
              <span className="h-0.5 w-4 rounded-full bg-slate-900" />
              <span className="h-0.5 w-4 rounded-full bg-slate-900" />
            </span>

            <span className="text-xs font-semibold text-slate-700 sm:text-sm">
              Menu
            </span>
          </motion.button>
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
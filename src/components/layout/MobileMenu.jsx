import { motion } from "framer-motion";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  X,
  LogIn,
  UserPlus,
  Bell,
  ChevronRight,
} from "lucide-react";

import Logo from "../common/Logo";
import NavLinks from "./NavLinks";
import { useAuth } from "../../context/AuthContext";

const MobileMenu = ({ isOpen, closeMenu }) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-[min(88vw,24rem)] transform border-l border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] shadow-[0_24px_90px_rgba(15,23,42,0.22)] transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md">
                <Logo />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">DevSolve</p>
                <p className="text-sm font-semibold text-slate-900">Menu</p>
              </div>
            </div>

            <button
              onClick={closeMenu}
              aria-label="Close menu"
              className="rounded-full border border-slate-200 bg-white p-2 transition hover:border-indigo-200 hover:text-indigo-600"
            >
              <X size={20} />
            </button>
          </div>

          

          <nav className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
            <div className="mb-3 flex items-center justify-between px-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              <span>Menu</span>
              <span>Swipe down to close</span>
            </div>

            <AuthNavLinks closeMenu={closeMenu} />

           
          </nav>

          <div className="border-t border-slate-200 bg-white/90 px-5 py-5 backdrop-blur sm:px-6">
            <MobileBottomActions closeMenu={closeMenu} />
          </div>
        </div>
      </aside>
    </>
  );
};

export default MobileMenu;

function MobileBottomActions({ closeMenu }) {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="space-y-3">
        <Link
          to="/login"
          onClick={closeMenu}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 px-4 py-3 font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
        >
          <LogIn size={18} />
          Login
        </Link>

        <Link
          to="/register"
          onClick={closeMenu}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-indigo-600 to-violet-600 px-4 py-3 font-semibold text-white shadow-lg"
        >
          <UserPlus size={18} />
          Get Started
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Link
        to="/notifications"
        onClick={closeMenu}
        className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
      >
        <Bell size={17} />
        Notifications
      </Link>

      <Link
        to="/profile"
        onClick={closeMenu}
        className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <span className="text-xs font-bold">ME</span>
        </div>
        Profile
      </Link>
    </div>
  );
}

function AuthNavLinks({ closeMenu }) {
  const { user } = useAuth();

  if (!user) return null;

  return <NavLinks mobile={true} onClick={closeMenu} />;
}
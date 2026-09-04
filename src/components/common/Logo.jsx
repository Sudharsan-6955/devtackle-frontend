import { Link } from "react-router-dom";

const Logo = ({ showText = true, className = "" }) => {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2.5 shrink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] ${className}`}
      aria-label="DevTackle Home"
    >
      {/* Modern Hexagon Prism Code Emblem */}
      <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-stone-900 via-[#131826] to-[#0c101a] p-1.5 shadow-md shadow-amber-500/10 ring-1 ring-amber-500/30 transition-all duration-300 group-hover:ring-amber-500/60 group-hover:shadow-amber-500/25">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute inset-0 rounded-xl bg-amber-500/10 blur-sm group-hover:bg-amber-500/20 transition" />

        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full relative z-10"
        >
          <defs>
            <linearGradient id="logoAmberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="logoSparkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
          </defs>

          {/* Outer Hexagon Outline */}
          <path
            d="M20 3 L34 11 L34 29 L20 37 L6 29 L6 11 Z"
            stroke="url(#logoAmberGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#0F1420"
            fillOpacity="0.8"
          />

          {/* Left Code Bracket < */}
          <path
            d="M15 15 L10 20 L15 25"
            stroke="url(#logoAmberGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right Code Bracket > */}
          <path
            d="M25 15 L30 20 L25 25"
            stroke="url(#logoAmberGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Solution Slash Connector */}
          <path
            d="M23 13 L17 27"
            stroke="url(#logoSparkGrad)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Central Spark Core */}
          <circle cx="20" cy="20" r="2" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <span className="text-xl sm:text-2xl font-black tracking-tight flex items-center">
          <span className="text-stone-950 dark:text-white transition-colors">Dev</span>
          <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent">
            Tackle
          </span>
        </span>
      )}
    </Link>
  );
};

export default Logo;
import { motion } from "framer-motion";
import { Sparkles, PenSquare } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#080a0f] via-[#0d121f] to-[#141b2d] text-white">

      {/* Glow */}

      <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: .6,
          }}
          className="max-w-3xl"
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-amber-300 backdrop-blur">

            <Sparkles size={18} />

            Help the Community

          </div>

          <h1 className="mt-7 text-5xl font-black leading-tight text-white md:text-6xl">

            Create a New

            <span className="block bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200 bg-clip-text text-transparent">

              Problem

            </span>

          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">

            Ask technical questions, share real-world software problems,
            and receive quality solutions from developers worldwide.

          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <button className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3 font-bold text-stone-950 shadow-lg shadow-amber-500/25 transition hover:scale-105">

              <PenSquare size={18} />

              Start Writing

            </button>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Hero;
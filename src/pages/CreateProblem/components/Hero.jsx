import { motion } from "framer-motion";
import { Sparkles, PenSquare } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-indigo-700 via-violet-700 to-blue-600">

      {/* Glow */}

      <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />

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

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-white backdrop-blur">

            <Sparkles size={18} />

            Help the Community

          </div>

          <h1 className="mt-7 text-5xl font-black leading-tight text-white md:text-6xl">

            Create a New

            <span className="block bg-gradient-to-r from-cyan-300 to-yellow-300 bg-clip-text text-transparent">

              Problem

            </span>

          </h1>

          <p className="mt-6 text-lg leading-8 text-indigo-100">

            Ask technical questions, share real-world software problems,
            and receive quality solutions from developers worldwide.

          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <button className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700">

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
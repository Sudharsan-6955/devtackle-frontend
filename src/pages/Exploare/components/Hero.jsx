import { motion } from "framer-motion";
import {
  Sparkles,
  TrendingUp,
  Users,
  CheckCircle2,
} from "lucide-react";

const stats = [
  {
    title: "Problems",
    value: "12.4K+",
    icon: TrendingUp,
  },
  {
    title: "Developers",
    value: "8.9K+",
    icon: Users,
  },
  {
    title: "Solved",
    value: "9.1K+",
    icon: CheckCircle2,
  },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-indigo-700 via-violet-700 to-sky-600" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.18),transparent_30%)]" />

      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="py-24 md:py-32">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
            className="max-w-3xl"
          >

            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-white backdrop-blur">

              <Sparkles size={18} />

              Community Driven Learning

            </div>

            <h1 className="mt-7 text-5xl font-black leading-tight text-white md:text-7xl">

              Explore
              <span className="block bg-gradient-to-r from-cyan-300 to-yellow-300 bg-clip-text text-transparent">
                Developer Problems
              </span>

            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-indigo-100 md:text-xl">

              Discover real-world software engineering challenges,
              share your expertise, collaborate with developers,
              and build your reputation in the DevSolve community.

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <button className="rounded-xl bg-white px-7 py-4 font-semibold text-indigo-700 transition hover:scale-105">

                Browse Problems

              </button>

              <button className="rounded-xl border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/20">

                Post a Problem

              </button>

            </div>

          </motion.div>

          {/* Stats */}

          <div className="mt-20 grid gap-5 sm:grid-cols-3">

            {stats.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * .15,
                  }}
                  className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl"
                >

                  <div className="flex items-center justify-between">

                    <div>

                      <p className="text-indigo-100">

                        {item.title}

                      </p>

                      <h2 className="mt-2 text-4xl font-black text-white">

                        {item.value}

                      </h2>

                    </div>

                    <div className="rounded-2xl bg-white/20 p-4">

                      <Icon
                        size={30}
                        className="text-white"
                      />

                    </div>

                  </div>

                </motion.div>

              );

            })}

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;
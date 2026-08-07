import { motion } from "framer-motion";

const shimmer = {
  hidden: {
    opacity: 0.4,
  },
  visible: {
    opacity: 1,
    transition: {
      repeat: Infinity,
      repeatType: "reverse",
      duration: 1,
    },
  },
};

const Skeleton = ({ className }) => (
  <motion.div
    variants={shimmer}
    initial="hidden"
    animate="visible"
    className={`rounded-xl bg-slate-200 ${className}`}
  />
);

const SkeletonCard = () => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Top Border */}

      <Skeleton className="mb-6 h-1 w-full rounded-full" />

      {/* Header */}

      <div className="flex items-start justify-between">

        <div className="flex items-center gap-4">

          <Skeleton className="h-14 w-14 rounded-full" />

          <div>

            <Skeleton className="h-4 w-32" />

            <Skeleton className="mt-3 h-3 w-24" />

            <Skeleton className="mt-3 h-3 w-20" />

          </div>

        </div>

        <Skeleton className="h-8 w-20 rounded-full" />

      </div>

      {/* Title */}

      <Skeleton className="mt-8 h-7 w-5/6" />

      <Skeleton className="mt-3 h-7 w-2/3" />

      {/* Description */}

      <Skeleton className="mt-6 h-4 w-full" />

      <Skeleton className="mt-3 h-4 w-11/12" />

      <Skeleton className="mt-3 h-4 w-3/4" />

      {/* Tags */}

      <div className="mt-6 flex flex-wrap gap-3">

        <Skeleton className="h-8 w-24 rounded-full" />

        <Skeleton className="h-8 w-20 rounded-full" />

        <Skeleton className="h-8 w-28 rounded-full" />

      </div>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between">

        <div className="flex gap-4">

          <Skeleton className="h-10 w-14 rounded-xl" />

          <Skeleton className="h-10 w-14 rounded-xl" />

          <Skeleton className="h-10 w-14 rounded-xl" />

        </div>

        <Skeleton className="h-11 w-32 rounded-xl" />

      </div>

    </div>
  );
};

export default SkeletonCard;
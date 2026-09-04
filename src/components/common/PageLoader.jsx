import { LoaderCircle } from "lucide-react";

const PageLoader = () => {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <LoaderCircle
          size={32}
          className="animate-spin text-amber-500"
        />

        <p className="text-sm font-medium text-stone-500 dark:text-slate-400">
          Loading...
        </p>
      </div>
    </div>
  );
};

export default PageLoader;
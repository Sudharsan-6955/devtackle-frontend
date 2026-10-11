const PublishFooter = () => {
  return (
    <div className="sticky bottom-0 border-t border-stone-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#0c101a]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-end gap-4 px-6 py-4">
        <button className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-800/80 px-5 py-2.5 text-stone-700 dark:text-slate-300 font-semibold transition hover:bg-stone-100 dark:hover:bg-slate-700 cursor-pointer">
          Save Draft
        </button>

        <button className="rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-2.5 font-bold text-stone-950 shadow-md shadow-amber-500/25 transition hover:scale-105 cursor-pointer">
          Publish Problem
        </button>
      </div>
    </div>
  );
};

export default PublishFooter;
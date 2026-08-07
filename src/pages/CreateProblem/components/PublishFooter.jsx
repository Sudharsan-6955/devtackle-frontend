const PublishFooter = () => {
  return (
    <div className="sticky bottom-0 border-t border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-end gap-4 px-6 py-4">
        <button className="rounded-xl border border-slate-300 px-5 py-2.5">
          Save Draft
        </button>

        <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 font-semibold text-white">
          Publish Problem
        </button>
      </div>
    </div>
  );
};

export default PublishFooter;
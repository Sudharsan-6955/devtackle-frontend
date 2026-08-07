const FormSidebar = () => {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">
        Posting Guidelines
      </h2>

      <ul className="mt-4 space-y-3 text-sm text-slate-600">
        <li>✅ Write a clear and descriptive title.</li>
        <li>✅ Explain what you have tried.</li>
        <li>✅ Include relevant code snippets.</li>
        <li>✅ Add screenshots if needed.</li>
        <li>✅ Use appropriate tags.</li>
      </ul>
    </aside>
  );
};

export default FormSidebar;
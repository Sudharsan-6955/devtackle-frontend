import { Link } from "react-router-dom";

const NotFound = () => {
	return (
		<div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-6 py-12">
			<div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
				<p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
					404
				</p>
				<h1 className="mt-3 text-3xl font-bold text-slate-900">
					Page not found
				</h1>
				<p className="mt-3 text-slate-600">
					The page you are looking for does not exist.
				</p>
				<Link
					to="/"
					className="mt-6 inline-flex items-center rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700"
				>
					Back to home
				</Link>
			</div>
		</div>
	);
};

export default NotFound;

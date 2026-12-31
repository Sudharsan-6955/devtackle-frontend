import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
	return (
		<div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-6 py-12">
			<Helmet>
				<title>Page not found — DevTackle</title>
				<meta name="robots" content="noindex, follow" />
			</Helmet>
			<div className="w-full max-w-md rounded-3xl border border-stone-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f1420]/95 p-8 text-center shadow-sm">
				<p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
					404
				</p>
				<h1 className="mt-3 text-3xl font-extrabold text-stone-950 dark:text-white">
					Page not found
				</h1>
				<p className="mt-3 text-stone-600 dark:text-slate-400">
					The page you are looking for does not exist or has moved.
				</p>
				<Link
					to="/"
					className="mt-6 inline-flex items-center rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3 font-bold text-stone-950 shadow-md shadow-amber-500/25 transition hover:scale-105"
				>
					Back to home
				</Link>
			</div>
		</div>
	);
};

export default NotFound;

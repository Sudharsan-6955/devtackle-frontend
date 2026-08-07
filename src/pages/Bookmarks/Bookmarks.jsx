import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Bookmarks = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 text-slate-700 px-4 sm:px-6 lg:px-8">
        <p className="text-lg font-medium">You need to be logged in to see bookmarks.</p>
        <p className="mt-4 text-sm">Please <Link to="/login" className="text-indigo-600 font-medium">sign in</Link> to view and manage your saved problems.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 text-slate-700 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold mb-4">Your Bookmarks</h1>
      <p className="text-sm text-slate-500">Saved problems you bookmarked will appear here.</p>
      {/* In a real app we'd fetch user's bookmarks from the API */}
    </div>
  );
};

export default Bookmarks;

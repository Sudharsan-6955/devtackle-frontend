import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import {
    Bookmark,
    CheckCircle2,
    Clock3,
    Heart,
    MessageSquare,
} from "lucide-react";

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 20,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
        },
    },
};

const categoryStyles = {
    Frontend: "bg-blue-100 text-blue-700",
    Backend: "bg-violet-100 text-violet-700",
    DevOps: "bg-orange-100 text-orange-700",
    Database: "bg-emerald-100 text-emerald-700",
    Security: "bg-red-100 text-red-700",
};

function BookmarkButton({ initial = false }) {
    const [bookmarked, setBookmarked] = useState(!!initial);
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleToggle = (e) => {
        e.stopPropagation();
        if (!user) {
            // send user to login if not authenticated
            navigate('/login');
            return;
        }
        // locally toggle bookmarked state; in real app call API
        setBookmarked((v) => !v);
    };

    return (
        <motion.button
            onClick={handleToggle}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="flex h-11 w-11 items-center justify-center transition-all duration-300 hover:text-indigo-600"
        >
            <Bookmark size={20} className={bookmarked ? 'fill-indigo-600 text-indigo-600' : 'text-slate-500'} />
        </motion.button>
    );
}

const ProblemCard = ({ problem }) => {
    const navigate = useNavigate();
    const [votes, setVotes] = useState(problem.votes);
    const [liked, setLiked] = useState(false);

    const handleLike = (e) => {
        e.stopPropagation();
        setLiked((currentLiked) => {
            setVotes((currentVotes) => currentVotes + (currentLiked ? -1 : 1));
            return !currentLiked;
        });
    };

    return (
        <motion.article
            variants={cardVariants}
            whileHover={{
                y: -8,
                scale: 1.02,
            }}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-2xl"
        >

            {/* <div className="h-1 bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500" /> */}

            {/* Trending Badge */}

            {/* {problem.trending && (
                <div className="absolute left-5 top-5 z-20">

                    <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">

                        <Flame size={14} />

                        Trending

                    </span>

                </div>
            )} */}

            {/* Status & Bookmark */}




            <div className="p-4 sm:p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-4">

                    {/* Author */}

                    <div className="flex items-start justify-between">

                        <div className="flex items-center gap-3 sm:gap-4">

                            {/* <img
                            src={problem.author.name}
                            alt={problem.author.name}
                            className="h-14 w-14 rounded-full object-cover ring-2 ring-indigo-100"
                        /> */}

                            <div>

                                <h3 className="text-base font-bold text-slate-900 sm:text-lg">

                                    {problem.author.name}

                                </h3>

                                <p className="text-xs text-slate-500 sm:text-sm">

                                    {problem.author.role}

                                </p>

                                <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400 sm:text-xs">

                                    <Clock3 size={13} />

                                    {problem.timeAgo}

                                </div>

                            </div>

                        </div>



                    </div>
                    <div className="flex flex-wrap items-center gap-3 md:justify-end">

                        {/* Status */}

                        {problem.status === "Solved" ? (

                            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-2 text-xs font-semibold text-emerald-700 sm:px-4">

                                <CheckCircle2 size={14} />

                                Solved

                            </span>

                        ) : (

                            <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-3 py-2 text-xs font-semibold text-yellow-700 sm:px-4">

                                <Clock3 size={14} />

                                Open

                            </span>

                        )}

                        {/* Bookmark */}

                                            <BookmarkButton initial={problem.bookmarked} />

                    </div>
                </div>


                {/* Title */}

                <h2 className="mt-5 text-lg font-bold leading-snug text-slate-900 transition group-hover:text-indigo-600 sm:mt-6 sm:text-xl lg:text-2xl">

                    {problem.title}

                </h2>

                {/* Description */}

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">

                    {problem.description}

                </p>

                {/* Category */}

                <div className="mt-4 flex flex-wrap gap-2">

                    <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryStyles[problem.category]
                            }`}
                    >
                        {problem.category}
                    </span>

                    {problem.tags.map((tag) => (

                        <span
                            key={tag}
                            className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 transition hover:bg-indigo-100 hover:text-indigo-600"
                        >
                            #{tag}
                        </span>

                    ))}

                </div>

                {/* Divider */}

                <div className="my-4 border-t border-slate-100" />

                {/* Bottom Section continues in Part 4B */}

                {/* Footer */}

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    {/* Statistics */}

                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 lg:gap-5">

                        {/* Votes */}

                        <button
                            type="button"
                            onClick={handleLike}
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-50 px-3 py-2 transition hover:bg-indigo-50 hover:text-indigo-600 sm:flex-initial"
                        >

                            <Heart
                                size={16}
                                className={liked ? "fill-indigo-600 text-indigo-600" : "text-indigo-600"}
                            />

                            <span className="text-sm font-semibold text-slate-700">

                                {votes}

                            </span>

                        </button>

                        {/* Comments */}

                        <button
                            type="button"
                            onClick={() => navigate(`/problems/${problem.id}`)}
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-50 px-3 py-2 transition hover:bg-indigo-50 hover:text-indigo-600 sm:flex-initial"
                        >

                            <MessageSquare
                                size={16}
                                className="text-slate-500"
                            />

                            <span className="text-sm font-semibold text-slate-700">

                                {problem.comments}

                            </span>

                        </button>

                    </div>

                    {/* View Button */}

                    <motion.button
                        type="button"
                        onClick={() => navigate(`/problems/${problem.id}`)}

                        whileHover={{
                            scale: 1.05,
                        }}

                        whileTap={{
                            scale: .96,
                        }}

                        className="w-full rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-indigo-700 hover:shadow-xl sm:w-auto sm:px-5 sm:py-2.5"
                    >

                        solution →

                    </motion.button>

                </div>

            </div>

        </motion.article>

    );
};

export default ProblemCard;
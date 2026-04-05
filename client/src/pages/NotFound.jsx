import { Link, useNavigate } from "react-router-dom";
import bounce from "../assets/bounce.svg";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 px-4">
      <div className="text-center max-w-md w-full">

        {/* Animated illustration */}
        <div className="relative h-40 flex items-center justify-center mb-6">
          <div className="absolute w-44 h-44 rounded-full bg-blue-50 dark:bg-blue-950 animate-pulse" />
          <img src={bounce} className="framework" alt="bounce icon" />
        </div>

        {/* Error code */}
        <h1 className="text-7xl font-medium tracking-tight text-gray-900 dark:text-white mb-2">
          404
        </h1>

        {/* Heading */}
        <h2 className="text-xl font-medium text-gray-900 dark:text-white mb-2">
          Page not found
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
          The page you&apos;re looking for has gone missing.
          <br />
          It may have been moved, deleted, or never existed.
        </p>

        {/* Actions */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-blue-700 text-blue-50 hover:bg-blue-800 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L2 8l6 6M2 8h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Go home
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            Go back
          </button>
        </div>

        <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">Error code: 404</p>
      </div>
    </div>
  );
}
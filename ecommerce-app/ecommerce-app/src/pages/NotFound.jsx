import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-semibold">404</h1>
      <p className="text-lg mt-4">Your visited page not found</p>
      <p className="text-muted text-sm mt-2">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-block mt-8 bg-brand text-white px-8 py-3 rounded text-sm"
      >
        Back to home page
      </Link>
    </div>
  );
}

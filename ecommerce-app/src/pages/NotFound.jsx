import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-xs text-muted py-6 border-b border-black/10">
        <Link to="/" className="hover:text-ink">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">404 Error</span>
      </nav>

      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <h1 className="text-6xl font-semibold">404 Not Found</h1>
        <p className="text-sm mt-6">Your visited page not found. You may go home page.</p>
        <Link
          to="/"
          className="inline-block mt-8 bg-brand text-white px-8 py-3 rounded text-sm"
        >
          Back to home page
        </Link>
      </div>
    </div>
  );
}

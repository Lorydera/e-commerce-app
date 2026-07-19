import { Link, useSearchParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const q = query.trim().toLowerCase();

  const results = q
    ? products.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-xl font-semibold mb-1">Search results for "{query}"</h1>
      <p className="text-muted text-sm mb-8">{results.length} product{results.length === 1 ? "" : "s"} found</p>

      {results.length === 0 ? (
        <p className="text-muted">
          No products matched your search. <Link to="/" className="underline text-ink">Back to shop</Link>.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

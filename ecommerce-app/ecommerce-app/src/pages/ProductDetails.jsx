import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { products } from "../data/products";
import { Toggle } from "../components/Toggle";
import ProductCard from "../components/ProductCard";
import { addToCart } from "../store/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "../store/slices/wishlistSlice";

const defaultColors = ["#DB4444", "#1E429F"];
const defaultSizes = ["XS", "S", "M", "L", "XL"];

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const dispatch = useDispatch();
  const isWishlisted = useSelector((s) => s.wishlist.items.some((i) => i.id === id));
  const [qty, setQty] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(1);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-muted">Product not found.</p>
        <Link to="/" className="text-brand underline text-sm">
          Back to shop
        </Link>
      </div>
    );
  }

  const colors = product.colors || defaultColors;
  const sizes = product.sizes || defaultSizes;
  const thumbnails = Array.from({ length: 5 }, () => product.image);

  const relatedIds = ["p1", "p2", "p3", "p4"];
  const relatedProducts = relatedIds
    .map((relatedId) => products.find((p) => p.id === relatedId))
    .filter(Boolean);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <nav className="text-xs text-muted mb-8">
        <Link to="/account" className="hover:text-ink">Account</Link>
        <span className="mx-2">/</span>
        <span>{product.category}</span>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-[80px_1fr_1fr] gap-6">
        {/* Thumbnails */}
        <div className="flex md:flex-col gap-3 order-2 md:order-1">
          {thumbnails.map((thumb, i) => (
            <button
              key={i}
              onClick={() => setActiveThumb(i)}
              className={`w-16 h-16 rounded-md overflow-hidden bg-gray-100 border ${
                activeThumb === i ? "border-ink" : "border-transparent"
              }`}
            >
              <img src={thumb} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Main image */}
        <div className="bg-gray-100 rounded-md aspect-square overflow-hidden order-1 md:order-2">
          <img src={thumbnails[activeThumb]} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Details */}
        <div className="order-3">
          <h1 className="text-xl font-semibold">{product.name}</h1>

          <div className="flex items-center gap-3 text-sm text-muted mt-2">
            <span className="text-yellow-500">
              {"★".repeat(Math.round(product.rating))}
              {"☆".repeat(5 - Math.round(product.rating))}
            </span>
            <span>({product.reviews} Reviews)</span>
            <span className="text-black/20">|</span>
            <span className={product.inStock ?? true ? "text-green-600" : "text-brand"}>
              {(product.inStock ?? true) ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <p className="text-lg font-medium mt-4">${product.price}.00</p>
          <p className="text-sm text-muted mt-4 leading-relaxed pb-6 border-b border-black/10">
            {product.description}
          </p>

          <div className="flex items-center gap-4 mt-5">
            <span className="text-sm w-16">Colours:</span>
            <div className="flex gap-2">
              {colors.map((c, i) => (
                <button
                  key={c}
                  onClick={() => setColor(i)}
                  aria-label={`Colour ${i + 1}`}
                  className="w-5 h-5 rounded-full flex items-center justify-center border border-black/10"
                  style={{
                    boxShadow: color === i ? `0 0 0 2px white, 0 0 0 3px ${c}` : "none",
                    backgroundColor: c,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <span className="text-sm w-16">Size:</span>
            <div className="flex gap-2">
              {sizes.map((s, i) => (
                <button
                  key={s}
                  onClick={() => setSize(i)}
                  className={`w-8 h-8 text-xs rounded flex items-center justify-center border ${
                    size === i ? "bg-brand text-white border-brand" : "border-black/20"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center border border-black/20 rounded">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2">
                -
              </button>
              <span className="px-4 text-sm">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-3 py-2">
                +
              </button>
            </div>

            <button
              onClick={() =>
                dispatch(
                  addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, qty })
                )
              }
              className="bg-brand text-white px-8 py-2.5 rounded text-sm"
            >
              Buy Now
            </button>

            {/* Same shared Toggle component used on ProductCard and the
                Wishlist page. */}
            <Toggle
              initial={isWishlisted}
              onChange={(on) =>
                on ? dispatch(addToWishlist(product)) : dispatch(removeFromWishlist(product.id))
              }
              render={(on, toggle) => (
                <button
                  onClick={toggle}
                  aria-label={on ? "Remove from wishlist" : "Add to wishlist"}
                  className="w-10 h-10 border border-black/20 rounded flex items-center justify-center"
                >
                  <span className={on ? "text-brand" : "text-black/40"}>&#9829;</span>
                </button>
              )}
            />
          </div>

          <div className="border border-black/10 rounded-md mt-6">
            <div className="flex items-start gap-3 p-4 border-b border-black/10">
              <TruckIcon className="w-6 h-6 shrink-0" />
              <div>
                <p className="text-sm font-medium">Free Delivery</p>
                <p className="text-xs underline mt-1 cursor-pointer">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4">
              <ReturnIcon className="w-6 h-6 shrink-0" />
              <div>
                <p className="text-sm font-medium">Return Delivery</p>
                <p className="text-xs text-muted mt-1">
                  Free 30 Days Delivery Returns. <span className="underline cursor-pointer">Details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Item — same section styling as the Flash Sales section on Home. */}
      {relatedProducts.length > 0 && (
        <section className="py-16 mt-8 border-t border-black/10">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-8">
            <div className="flex items-center gap-4">
              <span className="w-5 h-10 bg-brand rounded-sm" />
              <h2 className="text-2xl sm:text-3xl font-semibold">Related Item</h2>
            </div>
            <div className="flex gap-2">
              <button aria-label="Previous" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                &larr;
              </button>
              <button aria-label="Next" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                &rarr;
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function TruckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M3 6h11v9H3z" />
      <path d="M14 10h4l3 3v2h-7z" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17.5" cy="18" r="1.6" />
    </svg>
  );
}

function ReturnIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M3 9a9 9 0 1 1 2.6 6.4" />
      <path d="M3 4v5h5" />
    </svg>
  );
}

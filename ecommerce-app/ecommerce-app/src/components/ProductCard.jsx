import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Toggle } from "./Toggle";
import { addToWishlist, removeFromWishlist } from "../store/slices/wishlistSlice";
import { addToCart } from "../store/slices/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const isWishlisted = useSelector((s) => s.wishlist.items.some((i) => i.id === product.id));

  return (
    <div className="group relative">
      <div className="relative bg-gray-100 rounded-md overflow-hidden aspect-square">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {product.discount && (
          <span className="absolute top-2 left-2 bg-brand text-white text-xs px-2 py-1 rounded">
            -{product.discount}%
          </span>
        )}


        <div className="absolute top-2 right-2 flex flex-col gap-2">
          <Toggle
            initial={isWishlisted}
            onChange={(next) =>
              next ? dispatch(addToWishlist(product)) : dispatch(removeFromWishlist(product.id))
            }
            render={(on, toggle) => (
              <button
                onClick={toggle}
                aria-label={on ? "Remove from wishlist" : "Add to wishlist"}
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow"
              >
                <HeartIcon filled={on} className="w-4 h-4" />
              </button>
            )}
          />
          <Link
            to={`/product/${product.id}`}
            aria-label="Quick view"
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow"
          >
            <EyeIcon className="w-4 h-4" />
          </Link>
        </div>

        <button
          onClick={() => dispatch(addToCart({ id: product.id, name: product.name, price: product.price, image: product.image }))}
          className="absolute bottom-0 left-0 right-0 bg-ink text-white text-sm py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-200"
        >
          Add to Cart
        </button>
      </div>

      <Link to={`/product/${product.id}`} className="block mt-3">
        <h3 className="text-sm font-medium">{product.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-brand font-medium">${product.price}</span>
          {product.oldPrice && (
            <span className="text-muted line-through text-sm">${product.oldPrice}</span>
          )}
        </div>
        <div className="text-xs text-muted mt-1">
          {"★".repeat(Math.round(product.rating))}
          {"☆".repeat(5 - Math.round(product.rating))} ({product.reviews})
        </div>
        {product.colors && (
          <div className="flex gap-1.5 mt-1.5">
            {product.colors.map((c) => (
              <span key={c} className="w-3 h-3 rounded-full" style={{ backgroundColor: c }} />
            ))}
          </div>
        )}
      </Link>
    </div>
  );
}

function HeartIcon({ filled, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "#DB4444" : "none"}
      stroke={filled ? "#DB4444" : "currentColor"}
      strokeWidth="1.6"
      {...props}
    >
      <path d="M12 21s-7.5-4.6-10-9.1C.6 8.6 2.2 5 5.7 5c2 0 3.4 1.1 4.3 2.4C11 6.1 12.4 5 14.4 5c3.5 0 5.1 3.6 3.6 6.9C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

function EyeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { withAuth } from "../hocs/withAuth";
import { Toggle } from "../components/Toggle";
import { removeFromWishlist } from "../store/slices/wishlistSlice";
import { addToCart } from "../store/slices/cartSlice";
import trashIcon from "../assets/icons/trash.svg";

function Wishlist() {
  const items = useSelector((s) => s.wishlist.items);
  // TODO: point this at whatever slice/selector holds your recommended
  // products — this is a guess based on the Figma "Just For You" section.
  const recommended = useSelector((s) => s.products?.recommended ?? []);
  const dispatch = useDispatch();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold">Wishlist ({items.length})</h1>
        {items.length > 0 && (
          <button
            onClick={() => items.forEach((p) => dispatch(addToCart({ id: p.id, name: p.name, price: p.price, image: p.image })))}
            className="border border-black/20 rounded px-4 py-2 text-sm"
          >
            Move All To Bag
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="text-muted">
          Nothing here yet. <Link to="/" className="underline text-ink">Keep browsing</Link>.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              wishlisted
              onToggleWishlist={(on) => {
                if (!on) dispatch(removeFromWishlist(product.id));
              }}
              onAddToCart={() =>
                dispatch(addToCart({ id: product.id, name: product.name, price: product.price, image: product.image }))
              }
            />
          ))}
        </div>
      )}

      {recommended.length > 0 && (
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <span className="w-3 h-8 bg-brand rounded-sm" />
              <h2 className="text-xl font-semibold">Just For You</h2>
            </div>
            <Link to="/shop" className="border border-black/20 rounded px-4 py-2 text-sm">
              See All
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {recommended.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() =>
                  dispatch(addToCart({ id: product.id, name: product.name, price: product.price, image: product.image }))
                }
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, wishlisted = false, onToggleWishlist, onAddToCart }) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="relative">
      <div className="relative bg-gray-100 rounded-md overflow-hidden aspect-square group">
        {hasDiscount && (
          <span className="absolute top-2 left-2 z-10 bg-brand text-white text-xs px-2 py-1 rounded">
            -{discountPercent}%
          </span>
        )}

        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </Link>

        {onToggleWishlist ? (
          <Toggle
            initial={wishlisted}
            onChange={onToggleWishlist}
            render={(on, toggle) => (
              <button
                onClick={toggle}
                aria-label="Remove from wishlist"
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow"
              >
                <img src={trashIcon} alt="" className="w-4 h-4" />
              </button>
            )}
          />
        ) : (
          <button
            aria-label="Quick view"
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow"
          >
            <img src={eyeIcon} alt="" className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={onAddToCart}
          className="absolute left-0 right-0 bottom-0 bg-ink text-white text-xs py-2 flex items-center justify-center gap-2"
        >
          <span aria-hidden="true">&#128722;</span> Add To Cart
        </button>
      </div>

      <div className="mt-3">
        <h3 className="text-sm font-medium">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className={hasDiscount ? "text-brand font-medium" : "font-medium"}>${product.price}</span>
          {hasDiscount && (
            <span className="text-muted line-through text-sm">${product.originalPrice}</span>
          )}
        </div>
        {typeof product.rating === "number" && (
          <div className="flex items-center gap-1 mt-1">
            <span className="text-yellow-400 text-xs">
              {"★".repeat(Math.round(product.rating))}
              {"☆".repeat(5 - Math.round(product.rating))}
            </span>
            {typeof product.reviewCount === "number" && (
              <span className="text-muted text-xs">({product.reviewCount})</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default withAuth(Wishlist);

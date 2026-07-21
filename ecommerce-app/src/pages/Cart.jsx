import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { withAuth } from "../hocs/withAuth";
import { removeFromCart, updateQty } from "../store/slices/cartSlice";

function Cart() {
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-xl font-semibold mb-6">Your Cart ({items.length})</h1>

      {items.length === 0 ? (
        <p className="text-muted">
          Your cart is empty. <Link to="/" className="underline text-ink">Start shopping</Link>.
        </p>
      ) : (
        <div className="grid md:grid-cols-[1fr_280px] gap-8">
          <div className="divide-y divide-black/10 border border-black/10 rounded-md">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-sm text-brand">${item.price}</p>
                </div>
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={(e) => dispatch(updateQty({ id: item.id, qty: Number(e.target.value) }))}
                  className="w-16 border border-black/20 rounded px-2 py-1 text-sm"
                  aria-label={`Quantity for ${item.name}`}
                />
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  aria-label={`Remove ${item.name}`}
                  className="text-muted hover:text-brand text-sm"
                >
                  &#10005;
                </button>
              </div>
            ))}
          </div>

          <div className="border border-black/10 rounded-md p-5 h-fit">
            <h2 className="font-medium mb-4">Cart Total</h2>
            <div className="flex justify-between text-sm py-2 border-b border-black/10">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between text-sm py-2 border-b border-black/10">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-medium py-3">
              <span>Total</span>
              <span>${subtotal}</span>
            </div>
            <button className="w-full bg-brand text-white rounded py-2.5 text-sm mt-2">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default withAuth(Cart);

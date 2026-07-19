import { Link, NavLink, useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useAuth } from "../hooks/useAuth";
import { Toggle } from "./Toggle";

const navLinkClass = ({ isActive }) =>
  `text-sm ${isActive ? "underline underline-offset-8" : "text-ink/90 hover:text-ink"}`;

export default function Navbar() {
  const { user, logOut } = useAuth();
  const cartCount = useSelector((s) => s.cart.items.reduce((n, i) => n + i.qty, 0));
  const wishlistCount = useSelector((s) => s.wishlist.items.length);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");

  const onWishlist = location.pathname.startsWith("/wishlist");
  const onCart = location.pathname.startsWith("/cart");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="border-b border-black/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 px-4 sm:px-6 h-20">
        <Link to="/" className="text-xl font-bold tracking-tight shrink-0">
          Exclusive
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <span className="text-sm text-ink/90 cursor-default">Contact</span>
          <span className="text-sm text-ink/90 cursor-default">About</span>
          {!user && (
            <NavLink to="/signup" className={navLinkClass}>
              Sign Up
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-6">
          <form
            onSubmit={handleSearchSubmit}
            className="hidden sm:flex items-center bg-gray-100 rounded px-4 py-2 gap-2"
          >
            <input
              type="search"
              placeholder="What are you looking for?"
              aria-label="Search products"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-sm outline-none w-40"
            />
            <button type="submit" aria-label="Submit search">
              <SearchIcon className="w-4 h-4" />
            </button>
          </form>

          <Link to="/wishlist" aria-label="Wishlist" className="relative">
            <HeartIcon active={onWishlist} className="w-6 h-6" />
            {wishlistCount > 0 && <Badge count={wishlistCount} />}
          </Link>

          <Link to="/cart" aria-label="Cart" className="relative">
            <CartIcon active={onCart} className="w-6 h-6" />
            {cartCount > 0 && <Badge count={cartCount} />}
          </Link>

          {/* Account icon — uses the shared Toggle render-prop component
              to manage its own open/closed state (also used for the
              wishlist heart's on/off fill and the Account page's
              expand/collapse sections). */}
          <Toggle
            render={(open, toggle) => (
              <div className="relative">
                <button
                  onClick={toggle}
                  aria-expanded={open}
                  aria-label="Account menu"
                  className="flex items-center"
                >
                  <UserIcon className="w-6 h-6" />
                </button>
                {open && (
                  <div className="absolute right-0 mt-3 w-48 bg-white border border-black/10 rounded-md shadow-lg py-2 z-20">
                    {user ? (
                      <>
                        <div className="px-4 py-2 text-xs text-muted truncate">{user.email}</div>
                        <DropdownLink to="/account" onClick={toggle}>
                          Manage My Account
                        </DropdownLink>
                        <DropdownLink to="/wishlist" onClick={toggle}>
                          My Wishlist
                        </DropdownLink>
                        <DropdownLink to="/cart" onClick={toggle}>
                          My Cart
                        </DropdownLink>
                        <button
                          onClick={() => {
                            toggle();
                            logOut();
                            navigate("/");
                          }}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-brand"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <DropdownLink to="/login" onClick={toggle}>
                          Log In
                        </DropdownLink>
                        <DropdownLink to="/signup" onClick={toggle}>
                          Sign Up
                        </DropdownLink>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          />
        </div>
      </div>
    </header>
  );
}

function SearchIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

function DropdownLink({ to, children, onClick }) {
  return (
    <Link to={to} onClick={onClick} className="block px-4 py-2 text-sm hover:bg-gray-50">
      {children}
    </Link>
  );
}

function Badge({ count }) {
  return (
    <span className="absolute -top-2 -right-2 bg-brand text-white text-[10px] leading-none rounded-full w-4 h-4 flex items-center justify-center">
      {count}
    </span>
  );
}

function HeartIcon({ active, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={active ? "#DB4444" : "none"}
      stroke={active ? "#DB4444" : "currentColor"}
      strokeWidth="1.6"
      {...props}
    >
      <path d="M12 21s-7.5-4.6-10-9.1C.6 8.6 2.2 5 5.7 5c2 0 3.4 1.1 4.3 2.4C11 6.1 12.4 5 14.4 5c3.5 0 5.1 3.6 3.6 6.9C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

function CartIcon({ active, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={active ? "#DB4444" : "currentColor"}
      strokeWidth="1.6"
      {...props}
    >
      <path d="M3 4h2l2.4 12.4a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L21 8H6" />
      <circle cx="9" cy="21" r="1" />
      <circle cx="17" cy="21" r="1" />
    </svg>
  );
}

function UserIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.9 3.6-6 8-6s8 2.1 8 6" />
    </svg>
  );
}

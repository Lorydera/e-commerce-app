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
      <div className="bg-ink text-white text-xs">
        <div className="max-w-7xl mx-auto relative flex items-center justify-center px-4 sm:px-6 py-2.5">
          <p className="text-center">
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
            <Link to="/" className="underline font-semibold">ShopNow</Link>
          </p>
          <select
            aria-label="Language"
            defaultValue="English"
            className="hidden sm:block absolute right-4 sm:right-6 bg-transparent text-white text-xs outline-none"
          >
            <option className="text-ink">English</option>
          </select>
        </div>
      </div>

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

          <Toggle
            render={(open, toggle) => (
              <div className="relative">
                <button
                  onClick={toggle}
                  aria-expanded={open}
                  aria-label="Account menu"
                  className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center"
                >
                  <UserIcon className="w-4 h-4" />
                </button>
                {open && (
                  <div className="absolute right-0 mt-3 w-56 bg-gradient-to-br from-[#1a1a1a] via-[#2a1a2e] to-[#6b2d78] text-white rounded-lg shadow-xl py-3 z-20">
                    <DropdownLink to="/account" onClick={toggle} icon={UserIcon}>
                      Manage My Account
                    </DropdownLink>
                    <DropdownLink to="/orders" onClick={toggle} icon={OrderIcon}>
                      My Order
                    </DropdownLink>
                    <DropdownLink to="/orders/cancellations" onClick={toggle} icon={CancelIcon}>
                      My Cancellations
                    </DropdownLink>
                    <DropdownLink to="/reviews" onClick={toggle} icon={StarIcon}>
                      My Reviews
                    </DropdownLink>
                    <button
                      onClick={() => {
                        toggle();
                        logOut();
                        navigate("/");
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-white/80 hover:text-white text-left"
                    >
                      <LogoutIcon className="w-4 h-4" />
                      Logout
                    </button>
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

function DropdownLink({ to, children, onClick, icon: Icon }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-3 px-4 py-2 text-sm text-white/80 hover:text-white"
    >
      {Icon && <Icon className="w-4 h-4" />}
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

function OrderIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M4 7l8-4 8 4-8 4-8-4Z" />
      <path d="M4 7v10l8 4 8-4V7" />
      <path d="M12 11v10" />
    </svg>
  );
}

function CancelIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 9l6 6M15 9l-6 6" />
    </svg>
  );
}

function StarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M12 3l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2L6.6 19.3l1.3-6-4.6-4.1 6.1-.6L12 3Z" />
    </svg>
  );
}

function LogoutIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5" />
      <path d="M21 12H9" />
    </svg>
  );
}

import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

/**
 * withAuth(Component) — protects any screen that requires a logged-in
 * user. Wrap Cart, Wishlist, and the Account Dropdown's content with
 * this instead of writing an `if (!user) redirect` check inside each
 * of them.
 *
 * - Waits for Firebase's initial auth check to finish before deciding
 *   (avoids a flash-redirect on page refresh).
 * - Redirects to /login, remembering where the user was headed via
 *   location state, if there's no authenticated user.
 * - Forwards all props to the wrapped component untouched.
 */
export function withAuth(Component) {
  function WithAuthComponent(props) {
    const { user, initializing } = useAuth();
    const location = useLocation();

    if (initializing) {
      return (
        <div className="flex min-h-[50vh] items-center justify-center text-muted">
          Loading...
        </div>
      );
    }

    if (!user) {
      return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return <Component {...props} />;
  }

  const wrappedName = Component.displayName || Component.name || "Component";
  WithAuthComponent.displayName = `WithAuth(${wrappedName})`;

  return WithAuthComponent;
}

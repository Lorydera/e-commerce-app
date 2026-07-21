import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";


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

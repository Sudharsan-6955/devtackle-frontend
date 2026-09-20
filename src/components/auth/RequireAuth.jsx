import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import PageLoader from "../common/PageLoader";

export default function RequireAuth({ children }) {
  const { user, isAuthenticated, authInitializing } = useAuth();
  const location = useLocation();

  if (authInitializing) {
    return <PageLoader />;
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // If OAuth user has not confirmed/set their username, enforce setup
  if (
    user &&
    user.isUsernameSet === false &&
    location.pathname !== "/set-username"
  ) {
    return <Navigate to="/set-username" replace />;
  }

  return children;
}
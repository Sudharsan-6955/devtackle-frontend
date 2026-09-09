import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import PageLoader from "../common/PageLoader";

export default function RequireAuth({ children }) {
  const { isAuthenticated, authInitializing } = useAuth();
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

  return children;
}
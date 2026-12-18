import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

const PublicOnlyRoute = () => {
  const { status } = useAuth();

  if (status === "loading") {
    return (
      <div className="container">
        <p>Checking session...</p>
      </div>
    );
  }

  if (status === "authenticated") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default PublicOnlyRoute;

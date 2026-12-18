import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";
import Loading from "./Loading";

const PublicOnlyRoute = () => {
  const { status } = useAuth();

  if (status === "loading") {
    return (
      <div className="container container-narrow">
        <Loading text="Checking session..." />
      </div>
    );
  }

  if (status === "authenticated") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default PublicOnlyRoute;

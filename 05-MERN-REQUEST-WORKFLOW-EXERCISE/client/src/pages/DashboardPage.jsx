import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import Message from "../components/Message";

const DashboardPage = () => {
  const { user, logout, reloadProfile } = useAuth();
  const navigate = useNavigate();

  const [reloading, setReloading] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const heading =
    user?.role === "ADMIN" ? "Admin Dashboard" : "Customer Dashboard";

  const handleReloadProfile = async () => {
    if (reloading) return;
    setReloading(true);
    setStatusMessage("");
    setErrorMessage("");
    try {
      await reloadProfile();
      setStatusMessage("Profile refreshed.");
    } catch (error) {
      if (!error.response) {
        setErrorMessage("Cannot reach the server. Please try again.");
      } else if (error.response.status !== 401) {
        setErrorMessage(
          error.response.data?.message || "Failed to reload profile."
        );
      }
    } finally {
      setReloading(false);
    }
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="container container-narrow">
      <h1>{heading}</h1>

      <Message type="success" text={statusMessage} />
      <Message type="error" text={errorMessage} />

      <ul className="detail-list">
        <li>
          <strong>Name:</strong> {user?.name}
        </li>
        <li>
          <strong>Email:</strong> {user?.email}
        </li>
        <li>
          <strong>Age:</strong> {user?.age}
        </li>
        <li>
          <strong>Role:</strong> {user?.role}
        </li>
      </ul>

      <div className="actions">
        <Link to="/requests" className="btn">
          Requests
        </Link>

        <button
          type="button"
          className="secondary"
          onClick={handleReloadProfile}
          disabled={reloading || loggingOut}
        >
          {reloading ? "Reloading..." : "Reload profile"}
        </button>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut || reloading}
        >
          {loggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { validateLoginForm } from "../utils/validators";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const successMessage = location.state?.successMessage || "";
  const authError = location.state?.authError || "";
  const from = location.state?.from?.pathname || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setFieldErrors({});
    setServerError("");

    const errors = validateLoginForm({ email, password });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      await login({
        email: email.trim(),
        password,
      });
      navigate(from, { replace: true });
    } catch (error) {
      if (!error.response) {
        setServerError("Cannot reach the server. Please try again.");
      } else {
        setServerError(error.response.data?.message || "Login failed.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const displayError = serverError || authError;

  return (
    <div className="container">
      <h1>Login</h1>

      {successMessage && !displayError && (
        <div className="alert alert-success" role="status">
          {successMessage}
        </div>
      )}

      {displayError && (
        <div className="alert alert-error" role="alert">
          {displayError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
          />
          {fieldErrors.email && (
            <p className="field-error">{fieldErrors.email}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={submitting}
          />
          <button
            type="button"
            className="secondary"
            style={{ marginTop: "6px", padding: "4px 10px", fontSize: "0.8rem" }}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"} password
          </button>
          {fieldErrors.password && (
            <p className="field-error">{fieldErrors.password}</p>
          )}
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Please wait..." : "Log in"}
        </button>
      </form>

      <p className="link-row">
        New here? <Link to="/register">Register</Link>
      </p>
    </div>
  );
};

export default LoginPage;

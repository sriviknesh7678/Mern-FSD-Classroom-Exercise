import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { validateRegisterForm } from "../utils/validators";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [serverErrorsList, setServerErrorsList] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setFieldErrors({});
    setServerError("");
    setServerErrorsList([]);

    const errors = validateRegisterForm({ name, email, password, age });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        age: Number(age),
      });

      navigate("/login", {
        replace: true,
        state: { successMessage: "Registration successful. Please log in." },
      });
    } catch (error) {
      if (!error.response) {
        setServerError("Cannot reach the server. Please try again.");
      } else {
        const data = error.response.data || {};
        setServerError(data.message || "Registration failed.");
        if (Array.isArray(data.errors)) {
          setServerErrorsList(data.errors);
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h1>Register</h1>

      {serverError && (
        <div className="alert alert-error" role="alert">
          <div>{serverError}</div>
          {serverErrorsList.length > 0 && (
            <ul>
              {serverErrorsList.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="reg-name">Name</label>
          <input
            id="reg-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={submitting}
          />
          {fieldErrors.name && (
            <p className="field-error">{fieldErrors.name}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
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
          <label htmlFor="reg-password">Password</label>
          <input
            id="reg-password"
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

        <div className="form-group">
          <label htmlFor="reg-age">Age</label>
          <input
            id="reg-age"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            disabled={submitting}
          />
          {fieldErrors.age && <p className="field-error">{fieldErrors.age}</p>}
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Please wait..." : "Register"}
        </button>
      </form>

      <p className="link-row">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
};

export default RegisterPage;

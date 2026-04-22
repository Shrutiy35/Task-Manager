import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser, saveToken } from "../api.js";
import { sanitize, validateEmail, validatePassword } from "../utils/validators.js";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: sanitize(value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    if (!validateEmail(form.email)) {
      return setStatus({ type: "error", message: "Enter a valid email." });
    }
    if (!validatePassword(form.password)) {
      return setStatus({ type: "error", message: "Password must be at least 5 characters." });
    }

    try {
      setLoading(true);
      const data = await loginUser(form);
      saveToken(data.token);
      navigate("/dashboard");
    } catch (error) {
      setStatus({
        type: "error",
        message: error.msg || error.message || "Unable to login.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            minLength={5}
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
      <p className="auth-footer">
        Need an account? <Link to="/register">Register</Link>
      </p>
      {status.message && (
        <div className={`status-message ${status.type}`}>{status.message}</div>
      )}
    </section>
  );
};

export default Login;

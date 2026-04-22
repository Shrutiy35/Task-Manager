import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser, loginUser, saveToken } from "../api.js";
import { sanitize, validateEmail, validatePassword } from "../utils/validators.js";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: sanitize(value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    if (form.name.trim().length === 0) {
      return setStatus({ type: "error", message: "Name is required." });
    }
    if (!validateEmail(form.email)) {
      return setStatus({ type: "error", message: "Enter a valid email." });
    }
    if (!validatePassword(form.password)) {
      return setStatus({ type: "error", message: "Password must be at least 5 characters." });
    }

    try {
      setLoading(true);
      await registerUser(form);
      const loginResponse = await loginUser({ email: form.email, password: form.password });
      saveToken(loginResponse.token);
      navigate("/dashboard");
    } catch (error) {
      setStatus({
        type: "error",
        message: error.msg ||
          error.message ||
          "Registration failed. Please check your input and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-card">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>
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
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>
      <p className="auth-footer">
        Already registered? <Link to="/login">Login</Link>
      </p>
      {status.message && (
        <div className={`status-message ${status.type}`}>{status.message}</div>
      )}
    </section>
  );
};

export default Register;

import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Alert } from "../../../shared/components/Alert.jsx";
import { getFriendlyErrorMessage } from "../../../shared/api/apiError.js";

export function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "", rememberMe: false });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();

  const from = location.state?.from?.pathname || "/products";

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(form);
      navigate(from, { replace: true });
    } catch (apiError) {
      setError(getFriendlyErrorMessage(apiError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container auth-container">
      <section className="card auth-card">
        <h1>Iniciar sesión</h1>

        {searchParams.get("logout") && <Alert type="success">Sesión cerrada correctamente.</Alert>}
        {searchParams.get("expired") && <Alert type="error">Tu sesión expiró. Inicia sesión nuevamente.</Alert>}
        <Alert type="error">{error}</Alert>

        <form className="form-layout" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="username">Usuario</label>
            <input
              id="username"
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>

          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>

          <label className="check">
            <input
              type="checkbox"
              name="rememberMe"
              checked={form.rememberMe}
              onChange={handleChange}
            />
            <span>Recordarme</span>
          </label>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <hr />

        <p><strong>Admin:</strong> admin / Admin123*</p>
        <p><strong>User:</strong> user / User123*</p>
        <p className="muted">
          <Link to="/">Volver al inicio</Link>
        </p>
      </section>
    </main>
  );
}

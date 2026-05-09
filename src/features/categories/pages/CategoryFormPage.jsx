import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ApiError, detailsToFieldErrors, getFriendlyErrorMessage } from "../../../shared/api/apiError.js";
import { Alert } from "../../../shared/components/Alert.jsx";
import { FormErrors } from "../../../shared/components/FormErrors.jsx";
import { useAuth } from "../../auth/context/AuthContext.jsx";
import { createCategory } from "../services/categoryService.js";

export function CategoryFormPage() {
  const [name, setName] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [generalErrors, setGeneralErrors] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setFieldErrors({});
    setGeneralErrors([]);

    try {
      await createCategory({ name });
      navigate("/categories", { replace: true });
    } catch (apiError) {
      if (apiError instanceof ApiError && apiError.status === 401) {
        logout();
        navigate("/session-expired", { replace: true });
        return;
      }

      if (apiError instanceof ApiError && apiError.status === 403) {
        navigate("/access-denied", { replace: true });
        return;
      }

      if (apiError instanceof ApiError && apiError.details.length > 0) {
        setFieldErrors(detailsToFieldErrors(apiError.details));
        setGeneralErrors(apiError.details);
      }

      setError(getFriendlyErrorMessage(apiError));
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>Nueva categoría</h1>
        <Link className="btn btn-secondary" to="/categories">
          Volver
        </Link>
      </header>

      <section className="card">
        <Alert type="error">{error}</Alert>
        <FormErrors details={generalErrors} />

        <form className="form-layout" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Nombre</label>
            <input id="name" type="text" value={name} onChange={(event) => setName(event.target.value)} />
            {fieldErrors.name && <small className="error">{fieldErrors.name}</small>}
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Guardando..." : "Guardar"}
          </button>
        </form>
      </section>
    </main>
  );
}

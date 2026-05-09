import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ApiError, getFriendlyErrorMessage } from "../../../shared/api/apiError.js";
import { Alert } from "../../../shared/components/Alert.jsx";
import { Loading } from "../../../shared/components/Loading.jsx";
import { useAuth } from "../../auth/context/AuthContext.jsx";
import { findAllTags } from "../services/tagService.js";

export function TagListPage() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    let ignore = false;

    async function loadTags() {
      setLoading(true);
      setError("");

      try {
        const data = await findAllTags();
        if (!ignore) setTags(data ?? []);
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

        if (!ignore) setError(getFriendlyErrorMessage(apiError));
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadTags();

    return () => {
      ignore = true;
    };
  }, [logout, navigate]);

  return (
    <main className="container">
      <header className="page-header">
        <h1>Etiquetas</h1>
        <Link className="btn btn-primary" to="/tags/new">
          Nueva etiqueta
        </Link>
      </header>

      <Alert type="error">{error}</Alert>

      {loading ? (
        <Loading message="Cargando etiquetas..." />
      ) : (
        <section className="card">
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                </tr>
              </thead>
              <tbody>
                {tags.length === 0 && (
                  <tr>
                    <td colSpan="2">No hay etiquetas registradas.</td>
                  </tr>
                )}
                {tags.map((tag) => (
                  <tr key={tag.id}>
                    <td>{tag.id}</td>
                    <td>{tag.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  );
}

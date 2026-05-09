import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ApiError, getFriendlyErrorMessage } from "../../../shared/api/apiError.js";
import { Alert } from "../../../shared/components/Alert.jsx";
import { Loading } from "../../../shared/components/Loading.jsx";
import { useAuth } from "../../auth/context/AuthContext.jsx";
import { findAllCategories } from "../services/categoryService.js";

export function CategoryListPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      setLoading(true);
      setError("");

      try {
        const data = await findAllCategories();
        if (!ignore) setCategories(data ?? []);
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

    loadCategories();

    return () => {
      ignore = true;
    };
  }, [logout, navigate]);

  return (
    <main className="container">
      <header className="page-header">
        <h1>Categorías</h1>
        <Link className="btn btn-primary" to="/categories/new">
          Nueva categoría
        </Link>
      </header>

      <Alert type="error">{error}</Alert>

      {loading ? (
        <Loading message="Cargando categorías..." />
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
                {categories.length === 0 && (
                  <tr>
                    <td colSpan="2">No hay categorías registradas.</td>
                  </tr>
                )}
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.id}</td>
                    <td>{category.name}</td>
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

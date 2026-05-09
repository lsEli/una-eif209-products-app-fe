import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ApiError, getFriendlyErrorMessage } from "../../../shared/api/apiError.js";
import { Alert } from "../../../shared/components/Alert.jsx";
import { Loading } from "../../../shared/components/Loading.jsx";
import { useAuth } from "../../auth/context/AuthContext.jsx";
import { deleteProduct, findAllProducts, searchProductsByName } from "../services/productService.js";
import { ProductSearchForm } from "../components/ProductSearchForm.jsx";
import { ProductTable } from "../components/ProductTable.jsx";

export function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("name") ?? "";
  const navigate = useNavigate();
  const { isAdmin, logout } = useAuth();

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = searchTerm.trim()
        ? await searchProductsByName(searchTerm.trim())
        : await findAllProducts();

      setProducts(data ?? []);
    } catch (apiError) {
      if (apiError instanceof ApiError && apiError.status === 401) {
        logout();
        navigate("/session-expired", { replace: true });
        return;
      }

      setProducts([]);
      setError(getFriendlyErrorMessage(apiError));
    } finally {
      setLoading(false);
    }
  }, [searchTerm, navigate, logout]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  async function handleDelete(product) {
    const confirmed = window.confirm(`¿Desea eliminar el producto "${product.name}"?`);
    if (!confirmed) return;

    setSuccess("");
    setError("");

    try {
      await deleteProduct(product.id);
      setSuccess("Producto eliminado correctamente.");
      await loadProducts();
    } catch (apiError) {
      setError(getFriendlyErrorMessage(apiError));
    }
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>Productos</h1>
        {isAdmin && (
          <Link className="btn btn-primary" to="/products/new">
            Nuevo producto
          </Link>
        )}
      </header>

      <ProductSearchForm initialSearchTerm={searchTerm} />
      <Alert type="success">{success}</Alert>
      <Alert type="error">{error}</Alert>

      {loading ? <Loading message="Cargando productos..." /> : <ProductTable products={products} onDelete={handleDelete} />}
    </main>
  );
}

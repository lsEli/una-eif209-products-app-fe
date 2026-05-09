import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ApiError, getFriendlyErrorMessage } from "../../../shared/api/apiError.js";
import { Alert } from "../../../shared/components/Alert.jsx";
import { Loading } from "../../../shared/components/Loading.jsx";
import { formatCurrency, formatDateTime, valueOrDefault } from "../../../shared/utils/formatters.js";
import { useAuth } from "../../auth/context/AuthContext.jsx";
import { ProductTags } from "../components/ProductTags.jsx";
import { findProductById } from "../services/productService.js";

export function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;

    async function loadProduct() {
      setLoading(true);
      setError("");

      try {
        const data = await findProductById(id);
        if (!ignore) setProduct(data);
      } catch (apiError) {
        if (apiError instanceof ApiError && apiError.status === 401) {
          logout();
          navigate("/session-expired", { replace: true });
          return;
        }

        if (!ignore) setError(getFriendlyErrorMessage(apiError));
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadProduct();

    return () => {
      ignore = true;
    };
  }, [id, logout, navigate]);

  if (loading) {
    return (
      <main className="container">
        <Loading message="Cargando producto..." />
      </main>
    );
  }

  if (error) {
    return (
      <main className="container">
        <section className="card">
          <h1>Error</h1>
          <Alert type="error">{error}</Alert>
          <Link className="btn btn-secondary" to="/products">
            Volver a productos
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>Detalle de producto</h1>
        <div className="actions">
          <Link className="btn btn-secondary" to="/products">
            Volver
          </Link>
          {isAdmin && (
            <Link className="btn btn-warning" to={`/products/${product.id}/edit`}>
              Editar
            </Link>
          )}
        </div>
      </header>

      <section className="card detail-grid">
        <div><strong>ID:</strong> <span>{product.id}</span></div>
        <div><strong>Nombre:</strong> <span>{product.name}</span></div>
        <div><strong>Categoría:</strong> <span>{product.category?.name ?? "N/D"}</span></div>
        <div><strong>Precio base:</strong> <span>{formatCurrency(product.basePrice, product.currency)}</span></div>
        <div><strong>Precio final:</strong> <span>{formatCurrency(product.finalPrice, product.currency)}</span></div>
        <div><strong>Moneda:</strong> <span>{product.currency}</span></div>
        <div><strong>Activo:</strong> <span>{product.active ? "Sí" : "No"}</span></div>
        <div><strong>Creado en:</strong> <span>{formatDateTime(product.createdAt)}</span></div>

        <div>
          <strong>Etiquetas:</strong>{" "}
          <ProductTags tags={product.tags ?? []} />
        </div>

        <div>
          <strong>Fabricante:</strong>{" "}
          <span>{valueOrDefault(product.detail?.manufacturer)}</span>
        </div>

        <div>
          <strong>Garantía:</strong>{" "}
          <span>{valueOrDefault(product.detail?.warrantyInfo)}</span>
        </div>

        <div>
          <strong>Descripción:</strong>{" "}
          <span>{valueOrDefault(product.detail?.description)}</span>
        </div>
      </section>
    </main>
  );
}

import { Link } from "react-router-dom";
import { formatCurrency } from "../../../shared/utils/formatters.js";
import { useAuth } from "../../auth/context/AuthContext.jsx";
import { ProductTags } from "./ProductTags.jsx";

export function ProductTable({ products = [], onDelete }) {
  const { isAdmin } = useAuth();

  return (
    <section className="card">
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio base</th>
              <th>Precio final</th>
              <th>Etiquetas</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 && (
              <tr>
                <td colSpan="7">No hay productos registrados.</td>
              </tr>
            )}

            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category?.name ?? "N/D"}</td>
                <td>{formatCurrency(product.basePrice, product.currency)}</td>
                <td>{formatCurrency(product.finalPrice, product.currency)}</td>
                <td>
                  <ProductTags tags={product.tags ?? []} />
                </td>
                <td className="actions">
                  <Link className="btn btn-secondary btn-sm" to={`/products/${product.id}`}>
                    Ver
                  </Link>

                  {isAdmin && (
                    <>
                      <Link className="btn btn-warning btn-sm" to={`/products/${product.id}/edit`}>
                        Editar
                      </Link>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => onDelete(product)}
                      >
                        Eliminar
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

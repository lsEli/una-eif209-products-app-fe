import { Link } from "react-router-dom";
import { useAuth } from "../../auth/context/AuthContext.jsx";

export function HomePage() {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <main className="container">
      <section className="card">
        <h1>Bienvenido a Product App</h1>
        <p>Proyecto frontend con React, React Router, JWT y consumo de API REST.</p>

        <div className="actions">
          {isAuthenticated ? (
            <Link className="btn btn-primary" to="/products">
              Ir a productos
            </Link>
          ) : (
            <Link className="btn btn-primary" to="/login">
              Iniciar sesión
            </Link>
          )}

          {isAuthenticated && isAdmin && (
            <>
              <Link className="btn btn-secondary" to="/categories">
                Administrar categorías
              </Link>
              <Link className="btn btn-secondary" to="/tags">
                Administrar etiquetas
              </Link>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

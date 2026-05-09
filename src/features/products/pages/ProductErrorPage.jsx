import { Link } from "react-router-dom";

export function ProductErrorPage() {
  return (
    <main className="container">
      <section className="card">
        <h1>Error</h1>
        <p>Ocurrió un error al procesar la información del producto.</p>
        <Link className="btn btn-secondary" to="/products">
          Volver a productos
        </Link>
      </section>
    </main>
  );
}

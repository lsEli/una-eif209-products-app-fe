import { Link } from "react-router-dom";

export function SessionExpiredPage() {
  return (
    <main className="container">
      <section className="card">
        <h1>Sesión expirada</h1>
        <p>Tu sesión ya no es válida o fue reemplazada por otra sesión.</p>
        <Link className="btn btn-primary" to="/login?expired=true">
          Iniciar sesión de nuevo
        </Link>
      </section>
    </main>
  );
}

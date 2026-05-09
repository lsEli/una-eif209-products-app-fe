import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function ProductSearchForm({ initialSearchTerm = "" }) {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const navigate = useNavigate();

  useEffect(() => {
    setSearchTerm(initialSearchTerm);
  }, [initialSearchTerm]);

  function handleSubmit(event) {
    event.preventDefault();
    const cleanedTerm = searchTerm.trim();

    if (!cleanedTerm) {
      navigate("/products");
      return;
    }

    navigate(`/products?name=${encodeURIComponent(cleanedTerm)}`);
  }

  return (
    <section className="card">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Buscar por nombre"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <button type="submit" className="btn btn-secondary">
          Buscar
        </button>
        <Link className="btn btn-secondary" to="/products">
          Limpiar
        </Link>
      </form>
    </section>
  );
}

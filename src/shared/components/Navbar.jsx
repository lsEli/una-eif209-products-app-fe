import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/context/AuthContext.jsx";

export function Navbar() {
  const { isAuthenticated, username, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login?logout=true", { replace: true });
  }

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link className="brand" to="/">
          Product App
        </Link>

        <div className="nav-links">
          {isAuthenticated && <Link to="/products">Productos</Link>}
          {isAuthenticated && isAdmin && <Link to="/categories">Categorías</Link>}
          {isAuthenticated && isAdmin && <Link to="/tags">Etiquetas</Link>}
        </div>

        <div className="nav-user">
          {isAuthenticated ? (
            <>
              <span>
                Usuario: <strong>{username}</strong>
              </span>
              <button type="button" className="btn btn-danger btn-sm" onClick={handleLogout}>
                Salir
              </button>
            </>
          ) : (
            <Link className="btn btn-primary btn-sm" to="/login">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

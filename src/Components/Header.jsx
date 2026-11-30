import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../Styles/Header.css";

function Header() {
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    const nombre =
        user?.nombre ||
        user?.Nombre ||
        user?.name ||
        user?.Name ||
        "Usuario";

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <header className="header">
            <div className="header-container">

                {/* LOGO */}
                <Link to="/" className="logo">
                    <span className="logo-capy">CAPY</span>
                    <span className="logo-games">GAMES</span>
                </Link>

                {/* NAVEGACIÓN */}
                <nav className="nav-menu">
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Inicio
                    </NavLink>

                    <NavLink
                        to="/productos"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Catálogo
                    </NavLink>

                    <Link to="/#ofertas" className="nav-link">
                        Ofertas
                    </Link>

                    {isAdmin && (
                        <Link to="/admin" className="nav-link">
                            Administración
                        </Link>
                    )}
                </nav>

                {/* ACCIONES */}
                <div className="header-actions">

                    <div className="search-box">
                        <span className="search-icon">⌕</span>

                        <input
                            type="text"
                            placeholder="Buscar videojuegos..."
                        />
                    </div>

                    {isAuthenticated ? (
                        <>
                            <Link
                                to="/perfil"
                                className="header-button user-button"
                                title="Mi perfil"
                            >
                                ♙
                            </Link>

                            <span className="header-user-name">
                                {nombre}
                            </span>

                            <button
                                type="button"
                                className="header-button logout-button"
                                onClick={handleLogout}
                                title="Cerrar sesión"
                            >
                                ↪
                            </button>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            className="header-button user-button"
                            title="Iniciar sesión"
                        >
                            ♙
                        </Link>
                    )}

                    <Link
                        to="/carrito"
                        className="header-button cart-button"
                        title="Carrito"
                    >
                        🛒
                    </Link>

                </div>

            </div>
        </header>
    );
}

export default Header;

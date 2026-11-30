import { useEffect, useState } from "react";

import {
    Link,
    NavLink,
    useNavigate,
    useSearchParams
} from "react-router";

import { useAuth } from "../context/AuthContext";

import "../Styles/Header.css";

function Header() {

    // AUTENTICACIÓN
    const { user, isAuthenticated, isAdmin, logout } = useAuth();

    // NAVEGACIÓN Y BÚSQUEDA
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [busqueda, setBusqueda] = useState("");

    // NOMBRE DEL USUARIO
    const nombre =
        user?.nombre ||
        user?.Nombre ||
        user?.name ||
        user?.Name ||
        "Usuario";

    // SINCRONIZAR BUSCADOR CON LA URL
    useEffect(() => {
    // Sincroniza el buscador con el parámetro de búsqueda de la URL.
    // eslint-disable-next-line react-hooks/set-state-in-effect
        setBusqueda(searchParams.get("buscar") || "");
    }, [searchParams]);

    // CERRAR SESIÓN
    function handleLogout() {
        logout();
        navigate("/");
    }

    // BUSCAR VIDEOJUEGOS
    function handleSearch(e) {
        e.preventDefault();

        const termino = busqueda.trim();

        if (termino) {
            navigate(`/productos?buscar=${encodeURIComponent(termino)}`);
        } else {
            navigate("/productos");
        }
    }

    return (

        <header className="header">

            <div className="header-container">

                {/* LOGOTIPO */}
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

                    {/* BUSCADOR */}
                    <form
                        className="search-box"
                        onSubmit={handleSearch}
                    >

                        <button
                            type="submit"
                            className="search-icon search-submit"
                            aria-label="Buscar videojuegos"
                        >
                            ⌕
                        </button>

                        <input
                            type="text"
                            placeholder="Buscar videojuegos..."
                            value={busqueda}
                            onChange={(e) =>
                                setBusqueda(e.target.value)
                            }
                            aria-label="Buscar videojuegos"
                        />

                    </form>

                    {/* USUARIO */}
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

                    {/* CARRITO */}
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


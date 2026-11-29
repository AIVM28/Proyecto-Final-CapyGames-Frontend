import "../Styles/Header.css";
import { Link, NavLink } from "react-router";

function Header() {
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

                    <Link to="/login" className="header-button user-button">
                        ♙
                    </Link>

                    <Link to="/carrito" className="header-button cart-button">
                        🛒
                    </Link>

                </div>

            </div>

        </header>
    );
}

export default Header;

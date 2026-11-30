
import { useEffect } from "react";
import { Link, useLocation } from "react-router";

import "../Styles/Footer.css";

function Footer() {
    const location = useLocation();

    // Desplazarse a una sección cuando se navega desde otra página.
    useEffect(() => {
        if (location.pathname !== "/" || !location.hash) {
            return;
        }

        const sectionId = location.hash.substring(1);

        const frame = window.requestAnimationFrame(() => {
            document.getElementById(sectionId)?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });

        return () => window.cancelAnimationFrame(frame);
    }, [location.pathname, location.hash]);

    // Volver al inicio de la página.
    function handleHomeClick() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Desplazarse a una sección si ya estamos en Inicio.
    function handleSectionClick(sectionId) {
        if (location.pathname === "/") {
            window.requestAnimationFrame(() => {
                document.getElementById(sectionId)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            });
        }
    }

    return (
        <footer className="footer">

            <div className="footer-container">

                {/* INFORMACIÓN DE LA TIENDA */}
                <div className="footer-brand">

                    <h2>
                        CAPY<span>GAMES</span>
                    </h2>

                    <p>
                        Tu próxima aventura comienza aquí.
                        Descubre nuevos mundos y grandes historias.
                    </p>

                </div>

                {/* NAVEGACIÓN */}
                <div className="footer-column">

                    <h3>Explorar</h3>

                    <Link
                        to="/"
                        onClick={handleHomeClick}
                    >
                        Inicio
                    </Link>

                    <Link to="/productos">
                        Catálogo
                    </Link>

                </div>

                {/* SECCIONES DE CAPYGAMES */}
                <div className="footer-column">

                    <h3>CapyGames</h3>

                    <Link to="/productos">
                        Videojuegos
                    </Link>

                    <Link
                        to="/#categorias"
                        onClick={() => handleSectionClick("categorias")}
                    >
                        Categorías
                    </Link>

                    <Link
                        to="/#destacados"
                        onClick={() => handleSectionClick("destacados")}
                    >
                        Juegos destacados
                    </Link>

                </div>

            </div>

            {/* COPYRIGHT */}
            <div className="footer-bottom">

                <p>
                    © 2026 CapyGames. Todos los derechos reservados.
                </p>

                <span>GAMING EXPERIENCE</span>

            </div>

        </footer>
    );
}

export default Footer;

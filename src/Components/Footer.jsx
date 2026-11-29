
import "../Styles/Footer.css";

function Footer() {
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

                    <a href="#inicio">Inicio</a>
                    <a href="#catalogo">Catálogo</a>
                    <a href="#ofertas">Ofertas</a>

                </div>

                {/* INFORMACIÓN */}
                <div className="footer-column">

                    <h3>CapyGames</h3>

                    <a href="#productos">Videojuegos</a>
                    <a href="#categorias">Categorías</a>
                    <a href="#destacados">Juegos destacados</a>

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

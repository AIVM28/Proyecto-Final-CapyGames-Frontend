
import { Link } from "react-router-dom";
import "../Styles/Hero.css";

function Hero() {
    return (
        <section className="hero" id="inicio">

            {/* CONTENIDO PRINCIPAL */}
            <div className="hero-content">

                <span className="hero-tag">
                    GAMING EXPERIENCE
                </span>

                <h1>
                    TU PRÓXIMA AVENTURA
                    <br />
                    <span>COMIENZA AQUÍ.</span>
                </h1>

                <p>
                    Descubre nuevos mundos, vive grandes
                    historias y encuentra tus próximos
                    videojuegos favoritos.
                </p>

                <Link to="/productos" className="hero-button">
                    EXPLORAR CATÁLOGO
                </Link>

            </div>

            {/* ELEMENTO VISUAL */}
            <div className="hero-visual">

                <div className="hero-card">
                    <span>CAPY</span>
                    <h2>LEVEL UP</h2>
                    <h3>YOUR WORLD.</h3>
                    <p>GAMING STORE</p>
                </div>

            </div>

        </section>
    );
}

export default Hero;




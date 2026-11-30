
import { Link } from "react-router";
import "../Styles/Hero.css";

function Hero() {
    return (
        <section className="hero" id="inicio">

            <div className="hero-content">

                <span className="hero-tag">
                    YOUR GAMING STORE
                </span>

                <h1>
                    TU MUNDO GAMING
                    <br />
                    <span>COMIENZA AQUÍ.</span>
                </h1>

                <p>
                    Descubre videojuegos, consolas, periféricos
                    y accesorios. Equipa tu espacio y lleva
                    tu experiencia gaming al siguiente nivel.
                </p>

                <Link to="/productos" className="hero-button">
                    EXPLORAR CATÁLOGO
                </Link>

            </div>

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





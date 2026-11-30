
import { Link } from "react-router-dom";
import "../Styles/NotFound.css";

function NotFound() {
    return (
        <main className="not-found">
            <h1>404</h1>

            <h2>Página no encontrada</h2>

            <p>
                Parece que esta aventura no existe.
                Regresa a CapyGames y sigue explorando.
            </p>

            <Link to="/" className="not-found-button">
                VOLVER AL INICIO
            </Link>
        </main>
    );
}

export default NotFound;

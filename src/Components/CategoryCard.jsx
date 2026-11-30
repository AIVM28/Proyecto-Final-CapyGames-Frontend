
import { Link } from "react-router";

import "../Styles/CategoryCard.css";

function CategoryCard({ id, numero, nombre, descripcion }) {

    return (
        <Link
            to={`/productos?categoriaId=${id}`}
            className="category-card"
        >

            <span className="category-number">
                {numero}
            </span>

            <div className="category-content">

                <h3>{nombre}</h3>

                <p>{descripcion}</p>

                <span className="category-link">
                    EXPLORAR →
                </span>

            </div>

        </Link>
    );
}

export default CategoryCard;


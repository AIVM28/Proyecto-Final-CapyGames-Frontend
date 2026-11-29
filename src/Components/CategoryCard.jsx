
import "../Styles/CategoryCard.css";

function CategoryCard({ numero, nombre, descripcion }) {
    return (
        <div className="category-card">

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

        </div>
    );
}

export default CategoryCard;

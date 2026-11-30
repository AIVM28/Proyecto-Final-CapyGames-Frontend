
import "../Styles/ProductCard.css";
import { Link } from "react-router-dom";

function ProductCard({ producto, etiqueta }) {

    const {
        nombre,
        descripcion,
        precio,
        stock,
        imagenUrl
    } = producto;

    return (
        <Link
        to={`/productos/${producto.id}`}
        className="product-card-link"
    >

        <div className="product-card">

            {/* PORTADA */}
            <div className="product-cover">

                {imagenUrl ? (
                    <img
                        src={imagenUrl}
                        alt={nombre}
                        className="product-image"
                    />
                ) : (
                    <>
                        <h3>CAPYGAMES</h3>
                        <p>GAME COLLECTION</p>
                    </>
                )}

                {etiqueta && (
                    <span className="product-badge">
                        {etiqueta}
                    </span>
                )}

            </div>

            {/* INFORMACIÓN */}
            <div className="product-info">

                <h3>{nombre}</h3>

                <p className="product-description">
                    {descripcion}
                </p>

                <div className="product-bottom">

                    <span className="product-price">
                        ${Number(precio).toFixed(2)}
                    </span>

                    {typeof stock === "number" && (
                        <span className={`product-stock ${stock > 0 ? "available" : "unavailable"}`}>
                            {stock > 0 ? "Disponible" : "Agotado"}
                        </span>
                    )}

                </div>

            </div>

        </div>
    
    </Link>
    );
}

export default ProductCard;


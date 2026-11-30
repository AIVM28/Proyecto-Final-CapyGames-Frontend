
import { Link, useParams } from "react-router-dom";

import products from "../data/products";
import categories from "../data/categorias";

import "../Styles/ProductDetail.css";

function ProductDetail() {

    const { id } = useParams();

    const producto = products.find(
        (item) => item.id === Number(id) && item.activo
    );

    if (!producto) {
        return (
            <main className="detail-not-found">
                <h2>Videojuego no encontrado</h2>

                <Link to="/productos">
                    Volver al catálogo
                </Link>
            </main>
        );
    }

    const categoria = categories.find(
        (item) => item.id === producto.categoriaId
    );

    return (
        <main className="product-detail">

            <Link to="/productos" className="detail-back">
                ← Volver al catálogo
            </Link>

            <section className="detail-container">

                {/* PORTADA */}
                <div className="detail-image-container">

                    {producto.imagenUrl ? (
                        <img
                            src={producto.imagenUrl}
                            alt={producto.nombre}
                            className="detail-image"
                        />
                    ) : (
                        <div className="detail-image-placeholder">
                            <h2>CAPYGAMES</h2>
                            <p>GAME COLLECTION</p>
                        </div>
                    )}

                </div>

                {/* INFORMACIÓN */}
                <div className="detail-information">

                    <span className="detail-category">
                        {categoria
                            ? categoria.nombre
                            : "Videojuego"}
                    </span>

                    <h1>{producto.nombre}</h1>

                    <p className="detail-description">
                        {producto.descripcion}
                    </p>

                    <div className="detail-price">
                        ${Number(producto.precio).toFixed(2)}
                    </div>

                    <div className="detail-stock">
                        <span>
                            Disponibilidad:
                        </span>

                        <strong className={
                            producto.stock > 0
                                ? "available"
                                : "unavailable"
                        }>
                            {producto.stock > 0
                                ? "Disponible"
                                : "Agotado"}
                        </strong>
                    </div>

                </div>

            </section>

        </main>
    );
}

export default ProductDetail;

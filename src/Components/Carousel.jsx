
import { useRef } from "react";

import ProductCard from "./ProductCard";

import "../Styles/Carousel.css";

function Carousel({ productos = [] }) {

    // REFERENCIA AL CONTENEDOR DEL CARRUSEL
    const carouselRef = useRef(null);

    // MOVER EL CARRUSEL
    function moverCarousel(direccion) {

        if (!carouselRef.current) return;

        const desplazamiento =
            carouselRef.current.clientWidth * 0.85 * direccion;

        carouselRef.current.scrollBy({
            left: desplazamiento,
            behavior: "smooth"
        });

    }

    return (

        <div className="carousel-container">

            {/* BOTÓN ANTERIOR */}
            <button
                type="button"
                className="carousel-arrow carousel-arrow-left"
                onClick={() => moverCarousel(-1)}
                aria-label="Ver videojuegos anteriores"
            >
                ‹
            </button>

            {/* PRODUCTOS */}
            <div
                className="carousel-track"
                ref={carouselRef}
            >

                {productos.map((producto) => (

                    <div
                        className="carousel-item"
                        key={producto.id}
                    >

                        <ProductCard
                            producto={producto}
                            etiqueta="DESTACADO"
                        />

                    </div>

                ))}

                {productos.length === 0 && (
                    <p className="carousel-empty">
                        No hay videojuegos destacados disponibles.
                    </p>
                )}

            </div>

            {/* BOTÓN SIGUIENTE */}
            <button
                type="button"
                className="carousel-arrow carousel-arrow-right"
                onClick={() => moverCarousel(1)}
                aria-label="Ver siguientes videojuegos"
            >
                ›
            </button>

        </div>

    );
}

export default Carousel;


import Hero from "../Components/Hero";
import CategoryCard from "../Components/CategoryCard";
import Carousel from "../Components/Carousel";

import categories from "../data/categorias";
import products from "../data/products";

import "../Styles/Home.css";

function Home() {

    // PRODUCTOS ACTIVOS
    const productosActivos = products.filter(
        (product) => product.activo
    );

    return (

        <main>

            <Hero />

            {/* SECCIÓN DE CATEGORÍAS */}
            <section
                className="categories-section"
                id="categorias"
            >

                <div className="categories-heading">

                    <span className="categories-tag">
                        DESCUBRE TU GÉNERO
                    </span>

                    <h2>
                        Explora por <span>categoría</span>
                    </h2>

                    <p>
                        Encuentra tu próxima aventura entre
                        nuestros géneros destacados.
                    </p>

                </div>

                <div className="categories-grid">

                    {categories.map((category, index) => (

                        <CategoryCard
                            key={category.id}
                            id={category.id}
                            numero={`0${index + 1}`}
                            nombre={category.nombre}
                            descripcion={category.descripcion}
                        />

                    ))}

                </div>

            </section>


            {/* SECCIÓN DE PRODUCTOS DESTACADOS */}
            <section
                className="products-section"
                id="destacados"
            >

                <div className="products-heading">

                    <span className="categories-tag">
                        SELECCIÓN CAPYGAMES
                    </span>

                    <h2>
                        Juegos <span>destacados</span>
                    </h2>

                    <p>
                        Descubre algunos de nuestros títulos seleccionados.
                    </p>

                </div>

                <Carousel productos={productosActivos} />

            </section>

        </main>

    );

}

export default Home;




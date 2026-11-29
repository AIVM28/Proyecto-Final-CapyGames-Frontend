
import ProductCard from "../Components/ProductCard";

import categories from "../data/categorias";
import products from "../data/products";

import "../Styles/Products.css";

function Products() {

    const productosActivos = products.filter(
        (product) => product.activo
    );

    return (
        <main className="catalog-page">

            {/* ENCABEZADO */}
            <section className="catalog-heading">

                <span className="catalog-tag">
                    GAME COLLECTION
                </span>

                <h1>
                    Explora nuestro <span>catálogo</span>
                </h1>

                <p>
                    Encuentra tu próximo videojuego favorito.
                    Explora diferentes géneros y aventuras.
                </p>

            </section>

            {/* BUSCADOR Y FILTROS */}
            <section className="catalog-controls">

                <div className="catalog-search">
                    <input
                        type="text"
                        placeholder="Buscar videojuegos..."
                    />
                </div>

                <div className="catalog-categories">

                    <button className="category-filter active">
                        Todas
                    </button>

                    {categories.map((category) => (
                        <button
                            className="category-filter"
                            key={category.id}
                        >
                            {category.nombre}
                        </button>
                    ))}

                </div>

            </section>

            {/* RESULTADOS */}
            <section className="catalog-results">

                <div className="catalog-results-heading">

                    <h2>Todos los videojuegos</h2>

                    <p>
                        {productosActivos.length} productos encontrados
                    </p>

                </div>

                <div className="products-grid">

                    {productosActivos.map((product) => (
                        <ProductCard
                            key={product.id}
                            producto={product}
                        />
                    ))}

                </div>

            </section>

        </main>
    );
}

export default Products;

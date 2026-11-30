
import { useSearchParams } from "react-router";

import ProductCard from "../Components/ProductCard";

import categories from "../data/categorias";
import products from "../data/products";

import "../Styles/Products.css";

function Products() {

    // PARÁMETROS DE BÚSQUEDA Y FILTRADO
    const [searchParams, setSearchParams] = useSearchParams();

    // OBTENER BÚSQUEDA DESDE LA URL
    const busqueda = searchParams.get("buscar") || "";

    // OBTENER CATEGORÍA DESDE LA URL
    const categoriaParametro = searchParams.get("categoriaId");

    // COMPROBAR SI LA CATEGORÍA EXISTE
    const categoriaValida = categories.some(
        (category) => String(category.id) === categoriaParametro
    );

    const categoriaSeleccionada = categoriaValida
        ? categoriaParametro
        : "todas";


    // ACTUALIZAR BÚSQUEDA
    function actualizarBusqueda(nuevaBusqueda) {

        const nuevosParametros = new URLSearchParams(searchParams);

        if (nuevaBusqueda !== "") {
            nuevosParametros.set("buscar", nuevaBusqueda);
        } else {
            nuevosParametros.delete("buscar");
        }

        // Replace evita crear una entrada del historial por cada tecla
        setSearchParams(nuevosParametros, { replace: true });

    }


    // SELECCIONAR CATEGORÍA
    function seleccionarCategoria(categoriaId) {

        const nuevosParametros = new URLSearchParams(searchParams);

        if (categoriaId === "todas") {
            nuevosParametros.delete("categoriaId");
        } else {
            nuevosParametros.set("categoriaId", categoriaId);
        }

        setSearchParams(nuevosParametros);

    }


    // LIMPIAR BÚSQUEDA
    function limpiarBusqueda() {

        const nuevosParametros = new URLSearchParams(searchParams);

        nuevosParametros.delete("buscar");

        setSearchParams(nuevosParametros);

    }


    // LIMPIAR TODOS LOS FILTROS
    function limpiarFiltros() {

        setSearchParams(new URLSearchParams());

    }


    // PRODUCTOS ACTIVOS Y FILTRADOS
    const productosFiltrados = products.filter((product) => {

        // Solo mostramos productos activos
        const productoActivo = product.activo;

        // Comprobar coincidencia por nombre
        const coincideBusqueda = product.nombre
            .toLowerCase()
            .includes(busqueda.trim().toLowerCase());

        // Comprobar coincidencia por categoría
        const coincideCategoria =
            categoriaSeleccionada === "todas" ||
            String(product.categoriaId) === categoriaSeleccionada;

        return (
            productoActivo &&
            coincideBusqueda &&
            coincideCategoria
        );

    });


    // OBTENER EL NOMBRE DE LA CATEGORÍA
    const nombreCategoria = categories.find(
        (category) => String(category.id) === categoriaSeleccionada
    )?.nombre;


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

                {/* BUSCADOR */}
                <div className="catalog-search">

                    <input
                        type="text"
                        placeholder="Buscar videojuegos..."
                        value={busqueda}
                        onChange={(e) => actualizarBusqueda(e.target.value)}
                    />

                    {busqueda !== "" && (

                        <button
                            type="button"
                            className="catalog-search-clear"
                            onClick={limpiarBusqueda}
                            aria-label="Limpiar búsqueda"
                            title="Limpiar búsqueda"
                        >
                            ×
                        </button>

                    )}

                </div>


                {/* FILTROS POR CATEGORÍA */}
                <div className="catalog-categories">

                    <button
                        type="button"
                        className={
                            categoriaSeleccionada === "todas"
                                ? "category-filter active"
                                : "category-filter"
                        }
                        onClick={() => seleccionarCategoria("todas")}
                    >
                        Todas
                    </button>

                    {categories.map((category) => (

                        <button
                            type="button"
                            key={category.id}
                            className={
                                categoriaSeleccionada === String(category.id)
                                    ? "category-filter active"
                                    : "category-filter"
                            }
                            onClick={() =>
                                seleccionarCategoria(String(category.id))
                            }
                        >
                            {category.nombre}
                        </button>

                    ))}

                </div>


                {/* LIMPIAR CATEGORÍA */}
                {categoriaSeleccionada !== "todas" && (

                    <button
                        type="button"
                        className="catalog-clear-button"
                        onClick={() => seleccionarCategoria("todas")}
                    >
                        Limpiar filtro ×
                    </button>

                )}

            </section>


            {/* RESULTADOS */}
            <section className="catalog-results">

                <div className="catalog-results-heading">

                    <h2>
                        {nombreCategoria || "Todos los videojuegos"}
                    </h2>

                    <p>
                        {productosFiltrados.length} productos encontrados
                    </p>

                </div>


                {/* PRODUCTOS FILTRADOS */}
                {productosFiltrados.length > 0 ? (

                    <div className="products-grid">

                        {productosFiltrados.map((product) => (

                            <ProductCard
                                key={product.id}
                                producto={product}
                            />

                        ))}

                    </div>

                ) : (

                    /* SIN RESULTADOS */
                    <div className="catalog-empty">

                        <h3>No encontramos videojuegos</h3>

                        <p>
                            Prueba con otro nombre o selecciona
                            una categoría diferente.
                        </p>

                        <button
                            type="button"
                            onClick={limpiarFiltros}
                        >
                            VER TODOS LOS PRODUCTOS
                        </button>

                    </div>

                )}

            </section>

        </main>
    );
}

export default Products;



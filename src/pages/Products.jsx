
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import ProductCard from "../Components/ProductCard";

import productService from "../services/productService";
import categoryService from "../services/categoryService";

import "../Styles/Products.css";

function Products() {

    // PARÁMETROS DE BÚSQUEDA Y FILTRADO
    const [searchParams, setSearchParams] = useSearchParams();

    const busqueda = searchParams.get("buscar") || "";
    const categoriaParametro = searchParams.get("categoriaId") || "";

    const categoriaSeleccionada = categoriaParametro || "todas";


    // ESTADOS DE PRODUCTOS
    const [productos, setProductos] = useState([]);
    const [cargandoProductos, setCargandoProductos] = useState(true);
    const [errorProductos, setErrorProductos] = useState("");
    const [intentoProductos, setIntentoProductos] = useState(0);


    // ESTADOS DE CATEGORÍAS
    const [categorias, setCategorias] = useState([]);
    const [cargandoCategorias, setCargandoCategorias] = useState(true);
    const [errorCategorias, setErrorCategorias] = useState("");
    const [intentoCategorias, setIntentoCategorias] = useState(0);


    // CONSULTAR CATEGORÍAS
    useEffect(() => {

        let vigente = true;

        async function cargarCategorias() {

            setCargandoCategorias(true);
            setErrorCategorias("");

            try {

                const respuesta = await categoryService.obtenerTodas();

                if (!Array.isArray(respuesta)) {
                    throw new Error("La API devolvió un formato de categorías inválido.");
                }

                if (vigente) {
                    setCategorias(
                        respuesta.filter((categoria) => categoria.activa !== false)
                    );
                }

            } catch (error) {

                if (vigente) {
                    setErrorCategorias(
                        error.message || "No fue posible cargar las categorías."
                    );
                }

            } finally {

                if (vigente) {
                    setCargandoCategorias(false);
                }

            }

        }

        cargarCategorias();

        return () => {
            vigente = false;
        };

    }, [intentoCategorias]);


    // CONSULTAR PRODUCTOS
    useEffect(() => {

        let vigente = true;

        async function cargarProductos() {

            setCargandoProductos(true);
            setErrorProductos("");

            try {

                const respuesta = await productService.obtenerTodos({
                    categoriaId: categoriaParametro || undefined,
                    buscar: busqueda
                });

                if (!Array.isArray(respuesta)) {
                    throw new Error("La API devolvió un formato de productos inválido.");
                }

                if (vigente) {

                    // Evitar mostrar productos inactivos
                    setProductos(
                        respuesta.filter((producto) => producto.activo)
                    );

                }

            } catch (error) {

                if (vigente) {
                    setErrorProductos(
                        error.message || "No fue posible cargar los productos."
                    );
                }

            } finally {

                if (vigente) {
                    setCargandoProductos(false);
                }

            }

        }

        // Esperar 300 ms cuando hay una búsqueda escrita
        const tiempoEspera = busqueda ? 300 : 0;

        const temporizador = setTimeout(() => {
            cargarProductos();
        }, tiempoEspera);

        return () => {
            vigente = false;
            clearTimeout(temporizador);
        };

    }, [categoriaParametro, busqueda, intentoProductos]);


    // ACTUALIZAR BÚSQUEDA
    function actualizarBusqueda(nuevaBusqueda) {

        const nuevosParametros = new URLSearchParams(searchParams);

        if (nuevaBusqueda.trim()) {
            nuevosParametros.set("buscar", nuevaBusqueda);
        } else {
            nuevosParametros.delete("buscar");
        }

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


    // NOMBRE DE LA CATEGORÍA SELECCIONADA
    const nombreCategoria = categorias.find(
        (category) => String(category.id) === categoriaSeleccionada
    )?.nombre;


    return (

        <main className="catalog-page">

            {/* ENCABEZADO */}
            <section className="catalog-heading">

                <span className="catalog-tag">
                    GAMING STORE
                </span>

                <h1>
                    Explora nuestro <span>catálogo</span>
                </h1>

                <p>
                   Encuentra todo lo que necesitas para tu experiencia gaming.
                    Explora videojuegos, consolas, periféricos y accesorios.
                </p>

            </section>


            {/* BUSCADOR Y FILTROS */}
            <section className="catalog-controls">

                {/* BUSCADOR */}
                <div className="catalog-search">

                    <input
                        type="text"
                        placeholder="Buscar productos..."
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


                    {cargandoCategorias ? (

                        <span className="catalog-category-message">
                            Cargando categorías...
                        </span>

                    ) : errorCategorias ? (

                        <button
                            type="button"
                            className="catalog-retry-button"
                            onClick={() => setIntentoCategorias((n) => n + 1)}
                        >
                            Error al cargar categorías · Reintentar
                        </button>

                    ) : (

                        categorias.map((category) => (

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

                        ))

                    )}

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
                        {categoriaSeleccionada === "todas"
                            ? "Todos los productos"
                            : nombreCategoria || "Categoría seleccionada"
                        }
                    </h2>

                    <p>
                        {cargandoProductos
                            ? "Cargando productos..."
                            : errorProductos
                                ? "No se pudieron cargar los productos"
                                : `${productos.length} productos encontrados`
                        }
                    </p>

                </div>


                {/* ESTADO DE CARGA */}
                {cargandoProductos ? (

                    <div className="catalog-empty">
                        <h3>Cargando productos...</h3>
                        <p>Estamos consultando nuestro catálogo.</p>
                    </div>

                ) : errorProductos ? (

                    /* ESTADO DE ERROR */
                    <div className="catalog-empty">

                        <h3>No pudimos cargar los productos</h3>

                        <p>{errorProductos}</p>

                        <button
                            type="button"
                            onClick={() => setIntentoProductos((n) => n + 1)}
                        >
                            REINTENTAR
                        </button>

                    </div>

                ) : productos.length > 0 ? (

                    /* PRODUCTOS */
                    <div className="products-grid">

                        {productos.map((product) => (

                            <ProductCard
                                key={product.id}
                                producto={product}
                            />

                        ))}

                    </div>

                ) : (

                    /* CATÁLOGO VACÍO */
                    <div className="catalog-empty">

                        <h3>No encontramos productos</h3>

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





import { useEffect, useState } from "react";

import Hero from "../Components/Hero";
import CategoryCard from "../Components/CategoryCard";
import Carousel from "../Components/Carousel";

import productService from "../services/productService";
import categoriaService from "../services/categoriaService";

import "../Styles/Home.css";

function Home() {

    // ESTADOS DE PRODUCTOS
    const [productos, setProductos] = useState([]);
    const [cargandoProductos, setCargandoProductos] = useState(true);
    const [errorProductos, setErrorProductos] = useState("");

    // ESTADOS DE CATEGORÍAS
    const [categorias, setCategorias] = useState([]);
    const [cargandoCategorias, setCargandoCategorias] = useState(true);
    const [errorCategorias, setErrorCategorias] = useState("");

    // CONTROL DE RECARGA
    const [intento, setIntento] = useState(0);

    // CONSULTAR DATOS DE LA API
    useEffect(() => {

        let vigente = true;

        async function cargarDatos() {

            setCargandoProductos(true);
            setCargandoCategorias(true);

            setErrorProductos("");
            setErrorCategorias("");

            // Consultamos ambos servicios independientemente
            const [resultadoProductos, resultadoCategorias] =
                await Promise.allSettled([
                    productService.obtenerTodos(),
                    categoriaService.obtenerTodas()
                ]);

            // Evitar actualizar un componente desmontado
            if (!vigente) return;

            // PROCESAR PRODUCTOS
            if (resultadoProductos.status === "fulfilled") {

                const datos = resultadoProductos.value;

                if (Array.isArray(datos)) {

                    setProductos(
                        datos.filter((producto) => producto.activo)
                    );

                } else {

                    setErrorProductos(
                        "La API devolvió un formato de productos inválido."
                    );

                }

            } else {

                setErrorProductos(
                    resultadoProductos.reason?.message ||
                    "No fue posible cargar los productos."
                );

            }

            // PROCESAR CATEGORÍAS
            if (resultadoCategorias.status === "fulfilled") {

                const datos = resultadoCategorias.value;

                if (Array.isArray(datos)) {

                    setCategorias(
                        datos.filter((categoria) => categoria.activa !== false)
                    );

                } else {

                    setErrorCategorias(
                        "La API devolvió un formato de categorías inválido."
                    );

                }

            } else {

                setErrorCategorias(
                    resultadoCategorias.reason?.message ||
                    "No fue posible cargar las categorías."
                );

            }

            setCargandoProductos(false);
            setCargandoCategorias(false);

        }

        cargarDatos();

        return () => {
            vigente = false;
        };

    }, [intento]);


    // RECARGAR INFORMACIÓN
    function reintentarCarga() {
        setIntento((anterior) => anterior + 1);
    }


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

                    {cargandoCategorias ? (

                        <div className="home-data-state">
                            Cargando categorías...
                        </div>

                    ) : errorCategorias ? (

                        <div className="home-data-state">

                            <p>{errorCategorias}</p>

                            <button
                                type="button"
                                className="home-retry-button"
                                onClick={reintentarCarga}
                            >
                                REINTENTAR
                            </button>

                        </div>

                    ) : categorias.length > 0 ? (

                        categorias.map((category, index) => (

                            <CategoryCard
                                key={category.id}
                                id={category.id}
                                numero={`0${index + 1}`}
                                nombre={category.nombre}
                                descripcion={category.descripcion}
                            />

                        ))

                    ) : (

                        <div className="home-data-state">
                            No hay categorías disponibles.
                        </div>

                    )}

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


                {cargandoProductos ? (

                    <div className="home-data-state">
                        Cargando videojuegos...
                    </div>

                ) : errorProductos ? (

                    <div className="home-data-state">

                        <p>{errorProductos}</p>

                        <button
                            type="button"
                            className="home-retry-button"
                            onClick={reintentarCarga}
                        >
                            REINTENTAR
                        </button>

                    </div>

                ) : productos.length > 0 ? (

                    <Carousel productos={productos} />

                ) : (

                    <div className="home-data-state">
                        No hay videojuegos disponibles actualmente.
                    </div>

                )}

            </section>

        </main>

    );

}

export default Home;






import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import productService from "../services/productService";
import categoriaService from "../services/categoriaService";

import "../Styles/ProductDetail.css";

function ProductDetail() {

    const { id } = useParams();

    // ESTADOS DEL PRODUCTO
    const [producto, setProducto] = useState(null);
    const [categorias, setCategorias] = useState([]);

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // CONTROL DE REINTENTOS
    const [intento, setIntento] = useState(0);


    // CONSULTAR PRODUCTO Y CATEGORÍAS
    useEffect(() => {

        let vigente = true;

        async function cargarDatos() {

            setCargando(true);
            setError("");
            setProducto(null);

            // Consultar ambos servicios independientemente
            const [resultadoProducto, resultadoCategorias] =
                await Promise.allSettled([
                    productService.obtenerPorId(id),
                    categoriaService.obtenerTodas()
                ]);

            if (!vigente) return;


            // PROCESAR PRODUCTO
            if (resultadoProducto.status === "fulfilled") {

                const datos = resultadoProducto.value;

                if (!datos || datos.activo === false) {

                    setProducto(null);

                } else if (typeof datos !== "object" || Array.isArray(datos)) {

                    setError(
                        "La API devolvió un formato de producto inválido."
                    );

                } else {

                    setProducto(datos);

                }

            } else {

                // Diferenciar producto inexistente de error de servidor
                if (resultadoProducto.reason?.status === 404) {

                    setProducto(null);

                } else {

                    setError(
                        resultadoProducto.reason?.message ||
                        "No fue posible cargar el videojuego."
                    );

                }

            }


            // PROCESAR CATEGORÍAS
            if (
                resultadoCategorias.status === "fulfilled" &&
                Array.isArray(resultadoCategorias.value)
            ) {

                setCategorias(resultadoCategorias.value);

            }

            // Si falla categorías, el producto puede mostrarse igualmente
            setCargando(false);

        }

        cargarDatos();

        return () => {
            vigente = false;
        };

    }, [id, intento]);


    // REINTENTAR CONSULTA
    function reintentarCarga() {
        setIntento((anterior) => anterior + 1);
    }


    // ESTADO DE CARGA
    if (cargando) {

        return (
            <main className="detail-not-found">
                <h2>Cargando videojuego...</h2>
                <p>Estamos obteniendo la información del producto.</p>
            </main>
        );

    }


    // ESTADO DE ERROR
    if (error) {

        return (
            <main className="detail-not-found">

                <h2>No pudimos cargar el videojuego</h2>

                <p>{error}</p>

                <button
                    type="button"
                    className="detail-retry-button"
                    onClick={reintentarCarga}
                >
                    REINTENTAR
                </button>

                <Link to="/productos">
                    Volver al catálogo
                </Link>

            </main>
        );

    }


    // PRODUCTO INEXISTENTE O INACTIVO
    if (!producto) {

        return (
            <main className="detail-not-found">

                <h2>Videojuego no encontrado</h2>

                <p>
                    El videojuego solicitado no existe
                    o ya no está disponible.
                </p>

                <Link to="/productos">
                    Volver al catálogo
                </Link>

            </main>
        );

    }


    // OBTENER NOMBRE DE CATEGORÍA
    const categoria = producto.categoria?.nombre ||
        categorias.find(
            (item) => item.id === producto.categoriaId
        )?.nombre ||
        "Videojuego";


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
                        {categoria}
                    </span>

                    <h1>{producto.nombre}</h1>

                    <p className="detail-description">
                        {producto.descripcion}
                    </p>


                    {/* PRECIO */}
                    <div className="detail-price">
                        ${Number(producto.precio).toFixed(2)}
                    </div>


                    {/* DISPONIBILIDAD */}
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



import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";

import productService from "../services/productService";
import categoryService from "../services/categoryService";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

import "../Styles/ProductDetail.css";

function ProductDetail() {

    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const { isAuthenticated, isAdmin, loadingSession } = useAuth();
    const { agregarProducto, updating } = useCart();
    const { showToast } = useToast();

    const [producto, setProducto] = useState(null);
    const [categorias, setCategorias] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [intento, setIntento] = useState(0);
    const [errorImagen, setErrorImagen] = useState(false);

    // Consultar el producto y las categorías desde la API.
    useEffect(() => {
        let vigente = true;

        async function cargarDatos() {
            setCargando(true);
            setError("");
            setProducto(null);
            setErrorImagen(false);

            const [resultadoProducto, resultadoCategorias] =
                await Promise.allSettled([
                    productService.obtenerPorId(id),
                    categoryService.obtenerTodas()
                ]);

            if (!vigente) return;

            if (resultadoProducto.status === "fulfilled") {
                const datos = resultadoProducto.value;

                if (!datos || datos.activo !== true) {
                    setProducto(null);
                } else if (typeof datos !== "object" || Array.isArray(datos)) {
                    setError("La API devolvió un formato de producto inválido.");
                } else {
                    setProducto(datos);
                }
            } else if (resultadoProducto.reason?.status === 404) {
                setProducto(null);
            } else {
                setError(
                    resultadoProducto.reason?.message ||
                    "No fue posible cargar el videojuego."
                );
            }

            if (
                resultadoCategorias.status === "fulfilled" &&
                Array.isArray(resultadoCategorias.value)
            ) {
                setCategorias(resultadoCategorias.value);
            } else {
                // La categoría es complementaria: un fallo aquí no bloquea el detalle.
                setCategorias([]);
            }

            setCargando(false);
        }

        cargarDatos();

        return () => {
            vigente = false;
        };
    }, [id, intento]);

    function reintentarCarga() {
        setIntento((anterior) => anterior + 1);
    }

    async function handleAgregarAlCarrito() {
        if (loadingSession) {
            showToast("Estamos comprobando tu sesión. Inténtalo nuevamente.", "info");
            return;
        }

        if (!isAuthenticated) {
            showToast("Inicia sesión para agregar productos al carrito.", "warning");
            navigate("/login", {
                state: {
                    from: { pathname: location.pathname }
                }
            });
            return;
        }

        if (isAdmin) {
            showToast("Las cuentas de administrador no pueden utilizar el carrito.", "warning");
            return;
        }

        if (producto?.activo !== true || Number(producto?.stock) <= 0) {
            showToast("Este producto no está disponible.", "warning");
            return;
        }

        try {
            await agregarProducto(producto, 1);
            showToast(`${producto.nombre} se agregó al carrito.`, "success");
        } catch (err) {
            showToast(
                err.message || "No fue posible agregar el producto al carrito.",
                "error"
            );
        }
    }

    if (cargando) {
        return (
            <main className="detail-not-found">
                <h2>Cargando videojuego...</h2>
                <p>Estamos obteniendo la información del producto.</p>
            </main>
        );
    }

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
                <Link to="/productos">Volver al catálogo</Link>
            </main>
        );
    }

    if (!producto) {
        return (
            <main className="detail-not-found">
                <h2>Videojuego no encontrado</h2>
                <p>El videojuego solicitado no existe o ya no está disponible.</p>
                <Link to="/productos">Volver al catálogo</Link>
            </main>
        );
    }

    const categoria = producto.categoria?.nombre ||
        categorias.find((item) => item.id === producto.categoriaId)?.nombre ||
        "Videojuego";

    const productoDisponible = producto.activo === true && Number(producto.stock) > 0;

    return (
        <main className="product-detail">

            <Link to="/productos" className="detail-back">
                ← Volver al catálogo
            </Link>

            <section className="detail-container">

                {/* PORTADA */}
                <div className="detail-image-container">
                    {producto.imagenUrl && !errorImagen ? (
                        <img
                            src={producto.imagenUrl}
                            alt={producto.nombre}
                            className="detail-image"
                            onError={() => setErrorImagen(true)}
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

                    <div className="detail-price">
                        ${Number(producto.precio).toFixed(2)}
                    </div>

                    <div className="detail-stock">
                        <span>Disponibilidad:</span>
                        <strong className={productoDisponible ? "available" : "unavailable"}>
                            {productoDisponible ? `${producto.stock} disponibles` : "Agotado"}
                        </strong>
                    </div>

                    {!isAdmin && (
                        <button
                            type="button"
                            className="detail-add-button"
                            onClick={handleAgregarAlCarrito}
                            disabled={!productoDisponible || updating || loadingSession}
                        >
                            {!productoDisponible
                                ? "AGOTADO"
                                : updating
                                    ? "AGREGANDO..."
                                    : "AGREGAR AL CARRITO"}
                        </button>
                    )}

                    {!productoDisponible && (
                        <p className="detail-unavailable-message">
                            Este producto no está disponible actualmente.
                        </p>
                    )}
                </div>

            </section>
        </main>
    );
}

export default ProductDetail;

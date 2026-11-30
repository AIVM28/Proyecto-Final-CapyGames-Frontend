
import { Link } from "react-router";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

import "../Styles/Cart.css";

function CartProductImage({ imagenUrl, nombre }) {

    function handleImageError(event) {
        event.currentTarget.style.display = "none";
        event.currentTarget.nextElementSibling.style.display = "flex";
    }

    return (
        <div className="cart-product-image">

            {imagenUrl && (
                <img
                    src={imagenUrl}
                    alt={nombre}
                    onError={handleImageError}
                />
            )}

            <span style={{ display: imagenUrl ? "none" : "flex" }}>
                CAPYGAMES
            </span>

        </div>
    );

}


function Cart() {

    const {
        isAuthenticated,
        isAdmin,
        loadingSession
    } = useAuth();

    const {
        items,
        itemCount,
        subtotal,
        costoEnvio,
        total,
        loading,
        updating,
        error,
        obtenerCarrito,
        actualizarCantidad,
        eliminarProducto
    } = useCart();

    const { showToast } = useToast();


    // ACTUALIZAR CANTIDAD
    async function cambiarCantidad(item, nuevaCantidad) {

        try {

            await actualizarCantidad(item.id, nuevaCantidad);

            showToast(
                "Cantidad actualizada correctamente.",
                "success"
            );

        } catch (err) {

            showToast(
                err.message || "No fue posible actualizar la cantidad.",
                "error"
            );

        }

    }


    // ELIMINAR PRODUCTO
    async function handleEliminar(item) {

        try {

            await eliminarProducto(item.id);

            showToast(
                `${item.nombreProducto} eliminado del carrito.`,
                "success"
            );

        } catch (err) {

            showToast(
                err.message || "No fue posible eliminar el producto.",
                "error"
            );

        }

    }


    // CONSULTAR NUEVAMENTE EL CARRITO
    async function handleReintentar() {

        try {

            await obtenerCarrito();

            showToast(
                "Carrito actualizado.",
                "success"
            );

        } catch {

            showToast(
                "No fue posible recuperar el carrito.",
                "error"
            );

        }

    }


    // COMPROBAR CARGA DE SESIÓN
    if (loadingSession) {

        return (
            <main className="cart-page">
                <div className="cart-state">
                    Comprobando sesión...
                </div>
            </main>
        );

    }


    // COMPROBAR AUTENTICACIÓN
    if (!isAuthenticated || isAdmin) {

        return (
            <main className="cart-page">

                <div className="cart-heading">
                    <span>CAPYGAMES STORE</span>
                    <h1>Mi <strong>carrito</strong></h1>
                </div>

                <div className="cart-empty">

                    <h3>
                        {!isAuthenticated
                            ? "Inicia sesión para consultar tu carrito"
                            : "El carrito no está disponible para administradores"}
                    </h3>

                    <p>
                        {!isAuthenticated
                            ? "Accede con tu cuenta de cliente para agregar y consultar productos."
                            : "Esta funcionalidad está disponible para cuentas de cliente."}
                    </p>

                    <Link
                        to={!isAuthenticated ? "/login" : "/"}
                        className="cart-continue"
                    >
                        {!isAuthenticated
                            ? "Iniciar sesión"
                            : "Volver al inicio"}
                    </Link>

                </div>

            </main>
        );

    }


    // ESTADO DE CARGA
    if (loading) {

        return (
            <main className="cart-page">

                <div className="cart-state">
                    Cargando tu carrito...
                </div>

            </main>
        );

    }


    // ESTADO DE ERROR
    if (error) {

        return (
            <main className="cart-page">

                <div className="cart-empty">

                    <h3>No pudimos cargar tu carrito</h3>

                    <p>{error}</p>

                    <button
                        type="button"
                        className="checkout-button"
                        onClick={handleReintentar}
                    >
                        REINTENTAR
                    </button>

                </div>

            </main>
        );

    }


    // CARRITO VACÍO
    if (items.length === 0) {

        return (
            <main className="cart-page">

                <div className="cart-heading">
                    <span>CAPYGAMES STORE</span>

                    <h1>
                        Mi <strong>carrito</strong>
                    </h1>

                    <p>
                        Revisa tus productos antes de continuar.
                    </p>
                </div>

                <div className="cart-empty">

                    <div className="cart-empty-icon">
                        🛒
                    </div>

                    <h3>Tu carrito está vacío</h3>

                    <p>
                        Parece que todavía no has agregado
                        productos a tu carrito.
                    </p>

                    <Link
                        to="/productos"
                        className="cart-continue"
                    >
                        Explorar productos
                    </Link>

                </div>

            </main>
        );

    }


    return (

        <main className="cart-page">

            {/* ENCABEZADO */}
            <div className="cart-heading">

                <span>CAPYGAMES STORE</span>

                <h1>
                    Mi <strong>carrito</strong>
                </h1>

                <p>
                    Revisa tus productos antes de continuar.
                </p>

            </div>


            <div className="cart-layout">

                {/* PRODUCTOS */}
                <section className="cart-products">

                    <h2>
                        Productos seleccionados ({itemCount})
                    </h2>


                    {items.map((item) => {

                        const disponible =
                            item.productoActivo &&
                            item.stockDisponible > 0;

                        const puedeAumentar =
                            disponible &&
                            item.cantidad < item.stockDisponible;

                        return (

                            <article
                                className="cart-item"
                                key={item.id}
                            >

                                {/* IMAGEN */}
                                <CartProductImage
                                    imagenUrl={item.imagenUrl}
                                    nombre={item.nombreProducto}
                                />


                                {/* INFORMACIÓN */}
                                <div className="cart-product-info">

                                    <h3>
                                        {item.nombreProducto}
                                    </h3>

                                    <p className={
                                        disponible
                                            ? "cart-stock available"
                                            : "cart-stock unavailable"
                                    }>
                                        {disponible
                                            ? `${item.stockDisponible} unidades disponibles`
                                            : "Producto no disponible"}
                                    </p>

                                    <strong>
                                        ${Number(item.precioUnitario).toFixed(2)}
                                    </strong>

                                </div>


                                {/* ACCIONES */}
                                <div className="cart-item-actions">

                                    <div className="cart-quantity">

                                        <button
                                            type="button"
                                            disabled={
                                                updating ||
                                                !disponible ||
                                                item.cantidad <= 1
                                            }
                                            onClick={() => {
                                                const nuevaCantidad = Math.min(
                                                    item.cantidad - 1,
                                                    item.stockDisponible
                                                );

                                                cambiarCantidad(
                                                    item,
                                                    Math.max(1, nuevaCantidad)
                                                );
                                            }}
                                            aria-label="Disminuir cantidad"
                                        >
                                            −
                                        </button>

                                        <span>
                                            {item.cantidad}
                                        </span>

                                        <button
                                            type="button"
                                            disabled={
                                                updating ||
                                                !puedeAumentar
                                            }
                                            onClick={() =>
                                                cambiarCantidad(
                                                    item,
                                                    item.cantidad + 1
                                                )
                                            }
                                            aria-label="Aumentar cantidad"
                                        >
                                            +
                                        </button>

                                    </div>


                                    <button
                                        type="button"
                                        className="cart-remove"
                                        disabled={updating}
                                        onClick={() => handleEliminar(item)}
                                    >
                                        Eliminar
                                    </button>

                                </div>

                            </article>

                        );

                    })}


                    <Link
                        to="/productos"
                        className="cart-continue"
                    >
                        ← Seguir explorando
                    </Link>

                </section>


                {/* RESUMEN */}
                <aside className="cart-summary">

                    <h2>Resumen de compra</h2>

                    <div className="summary-line">
                        <span>Subtotal</span>

                        <span>
                            ${Number(subtotal).toFixed(2)}
                        </span>
                    </div>


                    <div className="summary-line">
                        <span>Envío</span>

                        <span>
                            {Number(costoEnvio) === 0
                                ? "Gratis"
                                : `$${Number(costoEnvio).toFixed(2)}`}
                        </span>
                    </div>


                    <p className="shipping-message">

                        {subtotal >= 999
                            ? "¡Tu compra tiene envío gratis!"
                            : `Te faltan $${(999 - subtotal).toFixed(2)} para obtener envío gratis.`}

                    </p>


                    <div className="summary-total">

                        <span>Total</span>

                        <strong>
                            ${Number(total).toFixed(2)}
                        </strong>

                    </div>


                    <button
                        type="button"
                        className="checkout-button"
                        disabled
                        title="El checkout se integrará en la siguiente etapa."
                    >
                        CONTINUAR CON LA COMPRA
                    </button>

                    <p className="checkout-note">
                        El envío y total se calculan desde el servidor.
                    </p>

                </aside>

            </div>

        </main>

    );

}

export default Cart;


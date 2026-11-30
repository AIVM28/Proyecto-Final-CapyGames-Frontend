import { Link } from "react-router";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

import "../Styles/Cart.css";

function CartProductImage({ imagenUrl, nombre }) {
    return (
        <div className="cart-product-image">
            {imagenUrl ? (
                <img
                    src={imagenUrl}
                    alt={nombre}
                    onError={(event) => {
                        event.currentTarget.style.display = "none";
                        event.currentTarget.nextElementSibling.style.display = "flex";
                    }}
                />
            ) : null}
            <span style={{ display: imagenUrl ? "none" : "flex" }}>
                CAPYGAMES
            </span>
        </div>
    );
}

function Cart() {

    const { isAuthenticated, isAdmin, loadingSession } = useAuth();
    const {
        items,
        subtotal,
        costoEnvio,
        total,
        loading,
        updating,
        error,
        carrito,
        obtenerCarrito,
        actualizarCantidad,
        eliminarProducto
    } = useCart();
    const { showToast } = useToast();

    async function cambiarCantidad(item, nuevaCantidad) {
        try {
            await actualizarCantidad(item.id, nuevaCantidad);
            showToast("Cantidad de producto actualizada.", "success");
        } catch (err) {
            showToast(err.message || "No fue posible actualizar la cantidad.", "error");
        }
    }

    async function handleEliminar(item) {
        try {
            await eliminarProducto(item.id);
            showToast(`${item.nombreProducto} eliminado del carrito.`, "info");
        } catch (err) {
            showToast(err.message || "No fue posible eliminar el producto.", "error");
        }
    }

    async function handleReintentar() {
        try {
            await obtenerCarrito();
        } catch (err) {
            showToast(err.message || "No fue posible recuperar el carrito.", "error");
        }
    }

    if (loadingSession) {
        return (
            <main className="cart-page">
                <div className="cart-state">Comprobando sesión...</div>
            </main>
        );
    }

    if (!isAuthenticated) {
        return (
            <main className="cart-page">
                <div className="cart-heading">
                    <span>CAPYGAMES STORE</span>
                    <h1>Mi <strong>carrito</strong></h1>
                    <p>Revisa tus productos antes de continuar.</p>
                </div>
                <div className="cart-empty">
                    <div className="cart-empty-icon">🛒</div>
                    <h3>Inicia sesión para consultar tu carrito</h3>
                    <p>Accede con tu cuenta de cliente para ver y administrar tus productos.</p>
                    <Link to="/login" className="cart-continue">Iniciar sesión</Link>
                </div>
            </main>
        );
    }

    if (isAdmin) {
        return (
            <main className="cart-page">
                <div className="cart-empty">
                    <h3>Carrito no disponible</h3>
                    <p>Esta funcionalidad está disponible para cuentas de cliente.</p>
                    <Link to="/" className="cart-continue">Volver al inicio</Link>
                </div>
            </main>
        );
    }

    if (loading || (!carrito && !error)) {
        return (
            <main className="cart-page">
                <div className="cart-state">Cargando tu carrito...</div>
            </main>
        );
    }

    if (error && !carrito) {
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

    if (items.length === 0) {
        return (
            <main className="cart-page">
                <div className="cart-heading">
                    <span>CAPYGAMES STORE</span>
                    <h1>Mi <strong>carrito</strong></h1>
                    <p>Revisa tus productos antes de continuar.</p>
                </div>
                <div className="cart-empty">
                    <div className="cart-empty-icon">🛒</div>
                    <h3>Tu carrito está vacío</h3>
                    <p>Parece que todavía no has agregado productos a tu carrito.</p>
                    <Link to="/productos" className="cart-continue">
                        Explorar productos
                    </Link>
                </div>
            </main>
        );
    }

    const puedeContinuarCompra = items.every((item) =>
        item.productoActivo === true &&
        Number(item.stockDisponible) > 0 &&
        Number(item.cantidad) <= Number(item.stockDisponible)
    );

    return (
        <main className="cart-page">

            <div className="cart-heading">
                <span>CAPYGAMES STORE</span>
                <h1>Mi <strong>carrito</strong></h1>
                <p>Revisa tus productos antes de continuar.</p>
            </div>

            <div className="cart-layout">

                <section className="cart-products">
                    <h2>Productos seleccionados ({items.length})</h2>

                    {error && (
                        <p className="cart-inline-error" role="alert">
                            {error}
                        </p>
                    )}

                    {items.map((item) => {
                        const disponible =
                            item.productoActivo === true &&
                            Number(item.stockDisponible) > 0;
                        const puedeAumentar =
                            disponible &&
                            Number(item.cantidad) < Number(item.stockDisponible);

                        return (
                            <article className="cart-item" key={item.id}>

                                <CartProductImage
                                    imagenUrl={item.imagenUrl}
                                    nombre={item.nombreProducto}
                                />

                                <div className="cart-product-info">
                                    <h3>{item.nombreProducto}</h3>
                                    <p className={disponible ? "cart-stock available" : "cart-stock unavailable"}>
                                        {disponible
                                            ? `${item.stockDisponible} unidades disponibles`
                                            : "Producto no disponible"}
                                    </p>
                                    <strong>
                                        ${Number(item.precioUnitario).toFixed(2)}
                                    </strong>
                                    <p className="cart-item-subtotal">
                                        Subtotal: ${Number(item.subtotal).toFixed(2)}
                                    </p>
                                </div>

                                <div className="cart-item-actions">
                                    <div className="cart-quantity">
                                        <button
                                            type="button"
                                            disabled={
                                                updating ||
                                                !disponible ||
                                                Number(item.cantidad) <= 1
                                            }
                                            onClick={() => cambiarCantidad(item, Number(item.cantidad) - 1)}
                                            aria-label="Disminuir cantidad"
                                        >
                                            −
                                        </button>

                                        <span>{item.cantidad}</span>

                                        <button
                                            type="button"
                                            disabled={updating || !puedeAumentar}
                                            onClick={() => cambiarCantidad(item, Number(item.cantidad) + 1)}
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

                    <Link to="/productos" className="cart-continue">
                        ← Seguir explorando
                    </Link>
                </section>

                <aside className="cart-summary">
                    <h2>Resumen de compra</h2>

                    <div className="summary-line">
                        <span>Subtotal</span>
                        <span>${Number(subtotal).toFixed(2)}</span>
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
                        {Number(subtotal) >= 999
                            ? "¡Tu compra tiene envío gratis!"
                            : `Te faltan $${(999 - Number(subtotal)).toFixed(2)} para obtener envío gratis.`}
                    </p>

                    <div className="summary-total">
                        <span>Total</span>
                        <strong>${Number(total).toFixed(2)}</strong>
                    </div>

                    {puedeContinuarCompra ? (
                        <Link to="/checkout" className="checkout-button">
                            CONTINUAR CON LA COMPRA
                        </Link>
                    ) : (
                        <button type="button" className="checkout-button" disabled>
                            REVISA LA DISPONIBILIDAD
                        </button>
                    )}

                    <p className="checkout-note">
                        El envío y total son calculados por el servidor.
                    </p>
                </aside>

            </div>
        </main>
    );
}

export default Cart;


import { useState } from "react";
import { Link } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import "../Styles/Cart.css";

function Cart() {
    const { showToast } = useToast();

    const [productos, setProductos] = useState([
        {
            id: 1,
            nombre: "Cyberpunk 2077",
            categoria: "RPG · Acción",
            precio: 799,
            cantidad: 1,
        },
        {
            id: 4,
            nombre: "Red Dead Redemption 2",
            categoria: "Aventura · Acción",
            precio: 599,
            cantidad: 1,
        },
    ]);

    function aumentarCantidad(id) {
        setProductos((previous) =>
            previous.map((producto) =>
                producto.id === id
                    ? {
                        ...producto,
                        cantidad: producto.cantidad + 1,
                    }
                    : producto
            )
        );

        showToast("Cantidad de producto actualizada.", "success");
    }

    function disminuirCantidad(id) {
        const producto = productos.find((item) => item.id === id);

        if (producto.cantidad === 1) {
            showToast(
                "La cantidad mínima es 1. Si deseas quitarlo, elimínalo del carrito.",
                "warning"
            );
            return;
        }

        setProductos((previous) =>
            previous.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        cantidad: item.cantidad - 1,
                    }
                    : item
            )
        );

        showToast("Cantidad de producto actualizada.", "success");
    }

    function eliminarProducto(id) {
        const producto = productos.find((item) => item.id === id);

        setProductos((previous) =>
            previous.filter((item) => item.id !== id)
        );

        showToast(
            `${producto.nombre} eliminado del carrito.`,
            "info"
        );
    }

    const subtotal = productos.reduce(
        (total, producto) =>
            total + producto.precio * producto.cantidad,
        0
    );

    const costoEnvio = subtotal === 0 || subtotal >= 999 ? 0 : 99;

    const total = subtotal + costoEnvio;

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

            <div className="cart-layout">

                <section className="cart-products">

                    <h2>
                        Productos seleccionados ({productos.length})
                    </h2>

                    {productos.length === 0 ? (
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
                    ) : (
                        productos.map((producto) => (
                            <article
                                className="cart-item"
                                key={producto.id}
                            >

                                <div className="cart-product-image">
                                    <span>CAPYGAMES</span>
                                </div>

                                <div className="cart-product-info">

                                    <h3>{producto.nombre}</h3>

                                    <p>{producto.categoria}</p>

                                    <strong>
                                        ${producto.precio.toFixed(2)}
                                    </strong>

                                </div>

                                <div className="cart-item-actions">

                                    <div className="cart-quantity">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                disminuirCantidad(producto.id)
                                            }
                                            aria-label="Disminuir cantidad"
                                        >
                                            −
                                        </button>

                                        <span>
                                            {producto.cantidad}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                aumentarCantidad(producto.id)
                                            }
                                            aria-label="Aumentar cantidad"
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        type="button"
                                        className="cart-remove"
                                        onClick={() =>
                                            eliminarProducto(producto.id)
                                        }
                                    >
                                        Eliminar
                                    </button>

                                </div>

                            </article>
                        ))
                    )}

                    {productos.length > 0 && (
                        <Link
                            to="/productos"
                            className="cart-continue"
                        >
                            ← Seguir explorando
                        </Link>
                    )}

                </section>

                <aside className="cart-summary">

                    <h2>Resumen de compra</h2>

                    <div className="summary-line">
                        <span>Subtotal</span>

                        <span>
                            ${subtotal.toFixed(2)}
                        </span>
                    </div>

                    <div className="summary-line">
                        <span>Envío</span>

                        <span>
                            {costoEnvio === 0
                                ? "Gratis"
                                : `$${costoEnvio.toFixed(2)}`}
                        </span>
                    </div>

                    <p className="shipping-message">
                        {subtotal >= 999
                            ? "¡Tu compra tiene envío gratis!"
                            : subtotal > 0
                                ? `Te faltan $${(999 - subtotal).toFixed(2)} para obtener envío gratis.`
                                : "Envío gratis en compras de $999 o más."}
                    </p>

                    <div className="summary-total">
                        <span>Total</span>

                        <strong>
                            ${total.toFixed(2)}
                        </strong>
                    </div>

                    {productos.length > 0 ? (
                        <Link
                            to="/checkout"
                            className="checkout-button"
                        >
                            CONTINUAR CON LA COMPRA
                        </Link>
                    ) : (
                        <button
                            type="button"
                            className="checkout-button"
                            disabled
                        >
                            CONTINUAR CON LA COMPRA
                        </button>
                    )}

                    <p className="checkout-note">
                        El envío y total se confirmarán al finalizar
                        tu pedido.
                    </p>

                </aside>

            </div>

        </main>
    );
}

export default Cart;

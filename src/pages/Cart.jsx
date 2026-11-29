
import { Link } from "react-router";
import "../Styles/Cart.css";

function Cart() {

    // Datos provisionales para diseñar el carrito
    const productos = [
        {
            id: 1,
            nombre: "Cyberpunk 2077",
            categoria: "RPG · Acción",
            precio: 799,
            cantidad: 1
        },
        {
            id: 4,
            nombre: "Red Dead Redemption 2",
            categoria: "Aventura · Acción",
            precio: 599,
            cantidad: 1
        }
    ];

    const subtotal = productos.reduce(
        (total, producto) =>
            total + producto.precio * producto.cantidad,
        0
    );

    const costoEnvio = subtotal >= 999 ? 0 : 99;

    const total = subtotal + costoEnvio;

    return (
        <main className="cart-page">

            {/* ENCABEZADO */}
            <div className="cart-heading">

                <span>CAPYGAMES STORE</span>

                <h1>Mi <strong>carrito</strong></h1>

                <p>
                    Revisa tus productos antes de continuar.
                </p>

            </div>

            <div className="cart-layout">

                {/* PRODUCTOS */}
                <section className="cart-products">

                    <h2>
                        Productos seleccionados
                    </h2>

                    {productos.map((producto) => (

                        <article className="cart-item" key={producto.id}>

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
                                    −
                                    <span>{producto.cantidad}</span>
                                    +
                                </div>

                                <span className="cart-remove">
                                    Eliminar
                                </span>

                            </div>

                        </article>

                    ))}

                    <Link to="/productos" className="cart-continue">
                        ← Seguir explorando
                    </Link>

                </section>

                {/* RESUMEN */}
                <aside className="cart-summary">

                    <h2>Resumen de compra</h2>

                    <div className="summary-line">

                        <span>Subtotal</span>

                        <span>${subtotal.toFixed(2)}</span>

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
                        Envío gratis en compras de $999 o más.
                    </p>

                    <div className="summary-total">

                        <span>Total</span>

                        <strong>${total.toFixed(2)}</strong>

                    </div>

                    <Link to="/checkout" className="checkout-button">
                        CONTINUAR CON LA COMPRA
                    </Link>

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

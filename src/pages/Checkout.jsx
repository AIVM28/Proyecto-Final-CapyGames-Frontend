
import { Link } from "react-router-dom";
import "../Styles/Checkout.css";

function Checkout() {

    // Direcciones provisionales
    const direcciones = [
        {
            id: 1,
            nombre: "Casa",
            calle: "Av. Universidad",
            numeroExterior: "123",
            colonia: "Centro",
            ciudad: "León",
            estado: "Guanajuato",
            codigoPostal: "37000",
            predeterminada: true
        },
        {
            id: 2,
            nombre: "Trabajo",
            calle: "Blvd. Campestre",
            numeroExterior: "456",
            colonia: "Jardines del Moral",
            ciudad: "León",
            estado: "Guanajuato",
            codigoPostal: "37160",
            predeterminada: false
        }
    ];

    // Productos provisionales
    const productos = [
        {
            id: 1,
            nombre: "Cyberpunk 2077",
            precio: 799,
            cantidad: 1
        },
        {
            id: 4,
            nombre: "Red Dead Redemption 2",
            precio: 599,
            cantidad: 1
        }
    ];

    // Cálculos del pedido
    const subtotal = productos.reduce(
        (total, producto) =>
            total + producto.precio * producto.cantidad,
        0
    );

    const costoEnvio = subtotal >= 999 ? 0 : 99;

    const total = subtotal + costoEnvio;

    return (
        <main className="checkout-page">

            {/* ENCABEZADO */}
            <div className="checkout-heading">

                <span>CAPYGAMES STORE</span>

                <h1>
                    Finalizar <strong>compra</strong>
                </h1>

                <p>
                    Revisa tus datos y confirma tu pedido.
                </p>

            </div>

            <div className="checkout-layout">

                {/* INFORMACIÓN DE COMPRA */}
                <div className="checkout-information">

                    {/* DIRECCIONES */}
                    <section className="checkout-section">

                        <h2>1. Dirección de envío</h2>

                        <div className="checkout-addresses">

                            {direcciones.map((direccion) => (

                                <label
                                    className="checkout-address"
                                    key={direccion.id}
                                >

                                    <input
                                        type="radio"
                                        name="direccion"
                                        defaultChecked={direccion.predeterminada}
                                    />

                                    <div className="checkout-address-info">

                                        <div className="checkout-address-header">

                                            <h3>{direccion.nombre}</h3>

                                            {direccion.predeterminada && (
                                                <span>
                                                    PREDETERMINADA
                                                </span>
                                            )}

                                        </div>

                                        <p>
                                            {direccion.calle}{" "}
                                            {direccion.numeroExterior}
                                        </p>

                                        <p>{direccion.colonia}</p>

                                        <p>
                                            {direccion.ciudad},{" "}
                                            {direccion.estado}
                                        </p>

                                        <p>
                                            C.P. {direccion.codigoPostal}
                                        </p>

                                    </div>

                                </label>

                            ))}

                        </div>

                        <Link
                            to="/direcciones"
                            className="checkout-address-link"
                        >
                            Administrar direcciones
                        </Link>

                    </section>

                    {/* MÉTODO DE PAGO */}
                    <section className="checkout-section">

                        <h2>2. Método de pago</h2>

                        <div className="payment-methods">

                            <label className="payment-option">

                                <input
                                    type="radio"
                                    name="metodoPago"
                                    value="Tarjeta"
                                    defaultChecked
                                />

                                <div>
                                    <h3>Tarjeta</h3>
                                    <p>Pago simulado con tarjeta.</p>
                                </div>

                            </label>

                            <label className="payment-option">

                                <input
                                    type="radio"
                                    name="metodoPago"
                                    value="Transferencia"
                                />

                                <div>
                                    <h3>Transferencia</h3>
                                    <p>Pago simulado por transferencia.</p>
                                </div>

                            </label>

                            <label className="payment-option">

                                <input
                                    type="radio"
                                    name="metodoPago"
                                    value="Contra entrega"
                                />

                                <div>
                                    <h3>Pago contra entrega</h3>
                                    <p>Paga al recibir tu pedido.</p>
                                </div>

                            </label>

                        </div>

                    </section>

                </div>

                {/* RESUMEN DEL PEDIDO */}
                <aside className="checkout-summary">

                    <h2>Resumen de compra</h2>

                    <div className="checkout-products">

                        {productos.map((producto) => (

                            <div
                                className="checkout-product"
                                key={producto.id}
                            >

                                <div>
                                    <h3>{producto.nombre}</h3>

                                    <p>
                                        Cantidad: {producto.cantidad}
                                    </p>
                                </div>

                                <strong>
                                    ${(producto.precio *
                                        producto.cantidad).toFixed(2)}
                                </strong>

                            </div>

                        ))}

                    </div>

                    <div className="checkout-total-details">

                        <div>
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>

                        <div>
                            <span>Envío</span>

                            <span>
                                {costoEnvio === 0
                                    ? "Gratis"
                                    : `$${costoEnvio.toFixed(2)}`}
                            </span>
                        </div>

                        <p>
                            Envío gratis en compras de $999 o más.
                        </p>

                    </div>

                    <div className="checkout-total">

                        <span>Total</span>

                        <strong>
                            ${total.toFixed(2)}
                        </strong>

                    </div>

                    <button
                        type="button"
                        className="checkout-confirm-button"
                    >
                        CONFIRMAR PEDIDO
                    </button>

                    <Link to="/carrito" className="checkout-back">
                        Volver al carrito
                    </Link>

                </aside>

            </div>

        </main>
    );
}

export default Checkout;

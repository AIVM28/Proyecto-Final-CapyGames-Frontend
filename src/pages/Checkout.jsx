import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import direccionService from "../services/direccionService";
import pedidoService from "../services/pedidoService";
import "../Styles/Checkout.css";

const money = (value) =>
    Number(value || 0).toFixed(2);

function Checkout() {

    const navigate = useNavigate();

    const {
        items,
        subtotal,
        costoEnvio,
        total,
        loading,
        obtenerCarrito
    } = useCart();

    const { showToast } = useToast();

    const [direcciones, setDirecciones] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState("");
    const [metodoPago, setMetodoPago] = useState("Tarjeta");

    const [loadingAddresses, setLoadingAddresses] = useState(true);
    const [addressError, setAddressError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // Consultar las direcciones del cliente.
    useEffect(() => {

        let active = true;

        async function cargarDirecciones() {

            try {

                setLoadingAddresses(true);
                setAddressError("");

                const respuesta = await direccionService.obtenerTodos();

                if (!active) return;

                const lista = Array.isArray(respuesta)
                    ? respuesta
                    : [];

                setDirecciones(lista);

                const predeterminada = lista.find(
                    (direccion) => direccion.predeterminada
                );

                const seleccion = predeterminada || lista[0];

                if (seleccion) {
                    setSelectedAddressId(String(seleccion.id));
                }

            } catch (error) {

                if (!active) return;

                console.error("Error al consultar direcciones:", error);

                setAddressError(
                    error.message || "No se pudieron consultar tus direcciones."
                );

            } finally {

                if (active) {
                    setLoadingAddresses(false);
                }

            }

        }

        cargarDirecciones();

        return () => {
            active = false;
        };

    }, []);

    // Crear el pedido utilizando el carrito actual.
    const handleConfirmarPedido = async () => {

        if (!items.length) {
            showToast("Tu carrito está vacío.", "warning");
            return;
        }

        if (!selectedAddressId) {
            showToast("Selecciona una dirección de envío.", "warning");
            return;
        }

        if (!metodoPago) {
            showToast("Selecciona un método de pago.", "warning");
            return;
        }

        try {

            setSubmitting(true);

            const pedido = await pedidoService.crear(
                Number(selectedAddressId),
                metodoPago
            );

            showToast(
                `Pedido #${pedido.folio ?? pedido.id} creado correctamente.`,
                "success"
            );

            // El backend vacía el carrito al crear el pedido.
            // Actualizamos el contexto para reflejar ese cambio.
            obtenerCarrito().catch((error) => {
                console.error("No se pudo actualizar el carrito:", error);
            });

            navigate("/pedidos");

        } catch (error) {

            console.error("Error al crear el pedido:", error);

            if (error.status === 400) {

                showToast(
                    error.message || "Verifica los datos de tu compra.",
                    "warning"
                );

            } else if (error.status === 404) {

                showToast(
                    error.message || "La dirección seleccionada no existe.",
                    "error"
                );

            } else if (error.status === 409) {

                showToast(
                    error.message || "No se pudo completar el pedido. Verifica el inventario.",
                    "error"
                );

            } else if (error.status === 401 || error.status === 403) {

                showToast(
                    "Tu sesión no está autorizada para realizar esta compra.",
                    "error"
                );

            } else {

                showToast(
                    error.message || "No se pudo crear el pedido.",
                    "error"
                );

            }

        } finally {

            setSubmitting(false);

        }

    };

    const cartSubtotal = Number(subtotal || 0);
    const shipping = Number(costoEnvio || 0);
    const cartTotal = Number(total || cartSubtotal + shipping);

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

            {loading ? (

                <p>Consultando tu carrito...</p>

            ) : !items.length ? (

                <section className="checkout-section">
                    <h2>Tu carrito está vacío</h2>

                    <p>
                        Agrega productos antes de finalizar tu compra.
                    </p>

                    <Link to="/productos" className="checkout-address-link">
                        Explorar productos
                    </Link>
                </section>

            ) : (

                <div className="checkout-layout">

                    {/* INFORMACIÓN DE COMPRA */}

                    <div className="checkout-information">

                        {/* DIRECCIONES */}

                        <section className="checkout-section">

                            <h2>1. Dirección de envío</h2>

                            {loadingAddresses ? (

                                <p>Consultando tus direcciones...</p>

                            ) : addressError ? (

                                <p role="alert">
                                    {addressError}
                                </p>

                            ) : !direcciones.length ? (

                                <p>
                                    Todavía no tienes direcciones registradas.
                                </p>

                            ) : (

                                <div className="checkout-addresses">

                                    {direcciones.map((direccion) => (

                                        <label
                                            className="checkout-address"
                                            key={direccion.id}
                                        >

                                            <input
                                                type="radio"
                                                name="direccion"
                                                value={direccion.id}
                                                checked={
                                                    selectedAddressId === String(direccion.id)
                                                }
                                                onChange={(e) =>
                                                    setSelectedAddressId(e.target.value)
                                                }
                                            />

                                            <div className="checkout-address-info">

                                                <div className="checkout-address-header">

                                                    <h3>
                                                        Dirección #{direccion.id}
                                                    </h3>

                                                    {direccion.predeterminada && (
                                                        <span>
                                                            PREDETERMINADA
                                                        </span>
                                                    )}

                                                </div>

                                                <p>
                                                    {direccion.calle}{" "}
                                                    {direccion.numeroExterior}
                                                    {direccion.numeroInterior
                                                        ? `, Int. ${direccion.numeroInterior}`
                                                        : ""}
                                                </p>

                                                <p>{direccion.colonia}</p>

                                                <p>
                                                    {direccion.ciudad},{" "}
                                                    {direccion.estado}
                                                </p>

                                                <p>
                                                    C.P. {direccion.codigoPostal}
                                                </p>

                                                {direccion.referencias && (
                                                    <p>
                                                        Referencias: {direccion.referencias}
                                                    </p>
                                                )}

                                            </div>

                                        </label>

                                    ))}

                                </div>

                            )}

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
                                        checked={metodoPago === "Tarjeta"}
                                        onChange={(e) =>
                                            setMetodoPago(e.target.value)
                                        }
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
                                        checked={metodoPago === "Transferencia"}
                                        onChange={(e) =>
                                            setMetodoPago(e.target.value)
                                        }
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
                                        value="Pago contra entrega"
                                        checked={metodoPago === "Pago contra entrega"}
                                        onChange={(e) =>
                                            setMetodoPago(e.target.value)
                                        }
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

                            {items.map((producto) => (

                                <div
                                    className="checkout-product"
                                    key={producto.id}
                                >

                                    <div>

                                        <h3>
                                            {producto.nombreProducto || "Producto"}
                                        </h3>

                                        <p>
                                            Cantidad: {producto.cantidad}
                                        </p>

                                    </div>

                                    <strong>
                                        ${money(producto.subtotal)}
                                    </strong>

                                </div>

                            ))}

                        </div>

                        <div className="checkout-total-details">

                            <div>
                                <span>Subtotal</span>
                                <span>${money(cartSubtotal)}</span>
                            </div>

                            <div>
                                <span>Envío</span>

                                <span>
                                    {shipping === 0
                                        ? "Gratis"
                                        : `$${money(shipping)}`}
                                </span>
                            </div>

                            <p>
                                Envío gratis en compras de $999 o más.
                            </p>

                        </div>

                        <div className="checkout-total">

                            <span>Total</span>

                            <strong>
                                ${money(cartTotal)}
                            </strong>

                        </div>

                        <button
                            type="button"
                            className="checkout-confirm-button"
                            onClick={handleConfirmarPedido}
                            disabled={
                                submitting ||
                                loadingAddresses ||
                                !direcciones.length ||
                                !!addressError ||
                                !selectedAddressId ||
                                !items.length
                            }
                        >
                            {submitting
                                ? "PROCESANDO PEDIDO..."
                                : "CONFIRMAR PEDIDO"}
                        </button>

                        <Link to="/carrito" className="checkout-back">
                            Volver al carrito
                        </Link>

                    </aside>

                </div>

            )}

        </main>

    );

}

export default Checkout;


import { useCallback, useEffect, useState } from "react";

import pedidoService from "../services/pedidoService";
import { useToast } from "../context/ToastContext";

import "../Styles/MyOrders.css";

const money = (value) =>
    Number(value || 0).toFixed(2);

const formatDate = (value) => {

    if (!value) return "Fecha no disponible";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Fecha no disponible";
    }

    return date.toLocaleDateString("es-MX", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

};

const formatFolio = (folio) => {

    if (folio === null || folio === undefined) {
        return "Sin folio";
    }

    return `CG-${String(folio).padStart(4, "0")}`;

};

const normalizeStatus = (status) =>
    String(status || "").toLowerCase();

function MyOrders() {

    const { showToast } = useToast();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [expandedOrder, setExpandedOrder] = useState(null);
    const [detailLoading, setDetailLoading] = useState(null);
    const [details, setDetails] = useState({});

    const [cancelingOrder, setCancelingOrder] = useState(null);

    // Consultar el historial de pedidos.
    const cargarPedidos = useCallback(async () => {

        try {

            setLoading(true);
            setError("");

            const respuesta = await pedidoService.obtenerTodos();

            setOrders(Array.isArray(respuesta) ? respuesta : []);

        } catch (err) {

            console.error("Error al consultar pedidos:", err);

            setError(
                err.message || "No se pudieron consultar tus pedidos."
            );

        } finally {

            setLoading(false);

        }

    }, []);

    useEffect(() => {

        cargarPedidos();

    }, [cargarPedidos]);

    // Consultar el detalle individual de un pedido.
    const handleVerDetalle = async (orderId) => {

        if (expandedOrder === orderId) {
            setExpandedOrder(null);
            return;
        }

        setExpandedOrder(orderId);

        // Si ya consultamos el detalle, reutilizamos el resultado.
        if (details[orderId]) {
            return;
        }

        try {

            setDetailLoading(orderId);

            const respuesta = await pedidoService.obtenerPorId(orderId);

            setDetails((prev) => ({
                ...prev,
                [orderId]: respuesta
            }));

        } catch (err) {

            console.error("Error al consultar detalle:", err);

            showToast(
                err.message || "No se pudo consultar el detalle del pedido.",
                "error"
            );

            setExpandedOrder(null);

        } finally {

            setDetailLoading(null);

        }

    };

    // Cancelar un pedido pendiente.
    const handleCancelar = async (order) => {

        const confirmado = window.confirm(
            `¿Estás seguro de cancelar el pedido ${formatFolio(order.folio)}?`
        );

        if (!confirmado) return;

        try {

            setCancelingOrder(order.id);

            await pedidoService.cancelar(order.id);

            showToast(
                "El pedido se canceló correctamente.",
                "success"
            );

            // Actualizar el historial después de cancelar.
            await cargarPedidos();

            // El detalle almacenado puede tener un estado anterior.
            setDetails((prev) => {
                const updated = { ...prev };
                delete updated[order.id];
                return updated;
            });

        } catch (err) {

            console.error("Error al cancelar pedido:", err);

            if (err.status === 409) {

                showToast(
                    err.message || "Este pedido ya no puede cancelarse.",
                    "warning"
                );

            } else if (err.status === 404) {

                showToast(
                    "No se encontró el pedido seleccionado.",
                    "error"
                );

            } else if (err.status === 401 || err.status === 403) {

                showToast(
                    "No tienes autorización para cancelar este pedido.",
                    "error"
                );

            } else {

                showToast(
                    err.message || "No se pudo cancelar el pedido.",
                    "error"
                );

            }

        } finally {

            setCancelingOrder(null);

        }

    };

    return (

        <main className="orders-page">

            {/* ENCABEZADO */}

            <div className="orders-heading">

                <span>MI CUENTA</span>

                <h1>
                    Mis <strong>pedidos</strong>
                </h1>

                <p>
                    Consulta tus compras y revisa su estado.
                </p>

            </div>

            {/* CARGA */}

            {loading ? (

                <p className="orders-message">
                    Consultando tus pedidos...
                </p>

            ) : error ? (

                <div className="orders-message orders-error">

                    <p>{error}</p>

                    <button
                        type="button"
                        onClick={cargarPedidos}
                    >
                        REINTENTAR
                    </button>

                </div>

            ) : !orders.length ? (

                <div className="orders-empty">

                    <h2>Aún no tienes pedidos</h2>

                    <p>
                        Cuando realices una compra, aparecerá aquí.
                    </p>

                </div>

            ) : (

                <section className="orders-list">

                    {orders.map((order) => {

                        const isExpanded = expandedOrder === order.id;

                        const orderDetails = details[order.id];

                        const status = normalizeStatus(order.estado);

                        const canCancel = status === "pendiente";

                        return (

                            <article
                                className="order-card"
                                key={order.id}
                            >

                                {/* ENCABEZADO DEL PEDIDO */}

                                <div className="order-header">

                                    <div>

                                        <h2>
                                            Pedido #{formatFolio(order.folio)}
                                        </h2>

                                        <p>
                                            Fecha: {formatDate(order.fecha)}
                                        </p>

                                    </div>

                                    <span
                                        className={`order-status ${status}`}
                                    >
                                        {order.estado}
                                    </span>

                                </div>

                                {/* INFORMACIÓN GENERAL */}

                                <div className="order-information">

                                    <div>
                                        <span>Método de pago</span>
                                        <strong>{order.metodoPago}</strong>
                                    </div>

                                    <div>
                                        <span>Productos</span>

                                        <strong>
                                            {(order.detalles || []).reduce(
                                                (total, item) =>
                                                    total + Number(item.cantidad || 0),
                                                0
                                            )}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Total</span>

                                        <strong>
                                            ${money(order.total)}
                                        </strong>
                                    </div>

                                </div>

                                {/* DETALLE */}

                                {isExpanded && (

                                    <div className="order-details">

                                        <h3>Productos del pedido</h3>

                                        {detailLoading === order.id ? (

                                            <p>
                                                Consultando detalle...
                                            </p>

                                        ) : orderDetails ? (

                                            <>

                                                {(orderDetails.detalles || []).map(
                                                    (detail, index) => (

                                                        <div
                                                            className="order-product"
                                                            key={`${detail.productoId}-${index}`}
                                                        >

                                                            <div>

                                                                <strong>
                                                                    {detail.nombreProducto}
                                                                </strong>

                                                                <p>
                                                                    Cantidad: {detail.cantidad}
                                                                </p>

                                                                <p>
                                                                    Precio unitario: $
                                                                    {money(detail.precioUnitario)}
                                                                </p>

                                                            </div>

                                                            <span>
                                                                ${money(detail.subtotal)}
                                                            </span>

                                                        </div>

                                                    )
                                                )}

                                                <div className="order-breakdown">

                                                    <div>
                                                        <span>Subtotal</span>
                                                        <strong>
                                                            ${money(orderDetails.subtotal)}
                                                        </strong>
                                                    </div>

                                                    <div>
                                                        <span>Costo de envío</span>
                                                        <strong>
                                                            {Number(orderDetails.costoEnvio) === 0
                                                                ? "Gratis"
                                                                : `$${money(orderDetails.costoEnvio)}`}
                                                        </strong>
                                                    </div>

                                                    <div className="order-breakdown-total">
                                                        <span>Total</span>
                                                        <strong>
                                                            ${money(orderDetails.total)}
                                                        </strong>
                                                    </div>

                                                </div>

                                            </>

                                        ) : (

                                            <p>No se encontró el detalle del pedido.</p>

                                        )}

                                    </div>

                                )}

                                {/* ACCIONES */}

                                <div className="order-actions">

                                    <button
                                        type="button"
                                        className="order-detail-button"
                                        onClick={() => handleVerDetalle(order.id)}
                                    >
                                        {isExpanded
                                            ? "OCULTAR DETALLE"
                                            : "VER DETALLE"}
                                    </button>

                                    {canCancel && (

                                        <button
                                            type="button"
                                            className="order-cancel-button"
                                            onClick={() => handleCancelar(order)}
                                            disabled={cancelingOrder === order.id}
                                        >
                                            {cancelingOrder === order.id
                                                ? "CANCELANDO..."
                                                : "CANCELAR PEDIDO"}
                                        </button>

                                    )}

                                </div>

                            </article>

                        );

                    })}

                </section>

            )}

        </main>

    );

}

export default MyOrders;

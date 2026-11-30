
import { useCallback, useEffect, useState } from "react";

import pedidoService from "../services/pedidoService";

import "../Styles/MyOrders.css";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [feedback, setFeedback] = useState("");

    const [cancellingId, setCancellingId] = useState(null);
    const [detailLoadingId, setDetailLoadingId] = useState(null);
    const [expandedOrderId, setExpandedOrderId] = useState(null);
    const [orderDetails, setOrderDetails] = useState({});

    // Obtener historial de pedidos desde la API.
    const loadOrders = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await pedidoService.obtenerTodos();

            const data = Array.isArray(response)
                ? response
                : response?.data ??
                  response?.pedidos ??
                  response?.items ??
                  [];

            if (!Array.isArray(data)) {
                throw new Error("Formato de pedidos inválido.");
            }

            setOrders(data);
        } catch (err) {
            setError(
                err.message || "No se pudieron cargar tus pedidos."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    // Cargar historial al entrar a la pantalla.
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadOrders();
    }, [loadOrders]);

    // Obtener propiedades considerando los nombres JSON habituales.
    const getValue = (object, camel, pascal, fallback = null) =>
        object?.[camel] ?? object?.[pascal] ?? fallback;

    const getOrderId = (order) =>
        getValue(order, "id", "Id");

    const getFolio = (order) =>
        getValue(order, "folio", "Folio") ?? getOrderId(order);

    const getStatus = (order) =>
        String(
            getValue(order, "estado", "Estado", "Pendiente")
        ).trim();

    const normalizeStatus = (status) => {
        const normalized = String(status).trim().toLowerCase();

        const aliases = {
            pending: "pendiente",
            paid: "pagado",
            sent: "enviado",
            shipped: "enviado",
            delivered: "entregado",
            cancelled: "cancelado",
            canceled: "cancelado",
        };

        return aliases[normalized] || normalized;
    };

    const getDetails = (order) =>
        getValue(order, "detalles", "Detalles", []) || [];

    const formatCurrency = (amount) =>
        new Intl.NumberFormat("es-MX", {
            style: "currency",
            currency: "MXN",
        }).format(Number(amount) || 0);

    const formatDate = (date) => {
        if (!date) return "Sin fecha";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Sin fecha";
        }

        return parsedDate.toLocaleDateString("es-MX", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    // Consultar el detalle individual de un pedido.
    const handleViewDetails = async (order) => {
        const id = getOrderId(order);

        if (id == null) return;

        if (String(expandedOrderId) === String(id)) {
            setExpandedOrderId(null);
            return;
        }

        // Evitar volver a consultar un detalle ya cargado.
        if (orderDetails[id]) {
            setExpandedOrderId(id);
            return;
        }

        try {
            setDetailLoadingId(id);
            setActionError("");

            const response = await pedidoService.obtenerPorId(id);

            const detail =
                response?.data ??
                response?.pedido ??
                response;

            setOrderDetails((previous) => ({
                ...previous,
                [id]: detail,
            }));

            setExpandedOrderId(id);
        } catch (err) {
            setActionError(
                err.message || "No se pudo consultar el detalle del pedido."
            );
        } finally {
            setDetailLoadingId(null);
        }
    };

    // Cancelar únicamente pedidos pendientes.
    const handleCancelOrder = async (order) => {
        const id = getOrderId(order);
        const status = normalizeStatus(getStatus(order));

        if (id == null || status !== "pendiente") {
            return;
        }

        const confirmed = window.confirm(
            `¿Deseas cancelar el pedido #${getFolio(order)}?`
        );

        if (!confirmed) return;

        try {
            setCancellingId(id);
            setActionError("");
            setFeedback("");

            await pedidoService.cancelar(id);

            setFeedback(
                `El pedido #${getFolio(order)} se canceló correctamente.`
            );

            // Actualizar el historial con la respuesta de la API.
            setOrders((previous) =>
                previous.map((item) =>
                    String(getOrderId(item)) === String(id)
                        ? { ...item, estado: "Cancelado" }
                        : item
                )
            );

            // Actualizar el detalle si ya estaba abierto.
            setOrderDetails((previous) => {
                if (!previous[id]) return previous;

                return {
                    ...previous,
                    [id]: {
                        ...previous[id],
                        estado: "Cancelado",
                    },
                };
            });
        } catch (err) {
            setActionError(
                err.message || "No se pudo cancelar el pedido."
            );
        } finally {
            setCancellingId(null);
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

            {/* MENSAJES */}
            {feedback && (
                <div className="orders-feedback" role="status">
                    {feedback}
                </div>
            )}

            {actionError && (
                <div className="orders-error" role="alert">
                    {actionError}
                </div>
            )}

            {/* CARGANDO */}
            {loading && (
                <div className="orders-message">
                    Cargando tus pedidos...
                </div>
            )}

            {/* ERROR DE CONSULTA */}
            {!loading && error && (
                <div className="orders-error" role="alert">
                    <p>{error}</p>

                    <button type="button" onClick={loadOrders}>
                        Reintentar
                    </button>
                </div>
            )}

            {/* SIN PEDIDOS */}
            {!loading && !error && orders.length === 0 && (
                <div className="orders-empty">
                    <h2>Aún no tienes pedidos</h2>

                    <p>
                        Cuando realices una compra, aparecerá aquí.
                    </p>
                </div>
            )}

            {/* LISTADO DE PEDIDOS */}
            {!loading && !error && orders.length > 0 && (
                <section className="orders-list">

                    {orders.map((order) => {
                        const id = getOrderId(order);
                        const folio = getFolio(order);
                        const status = getStatus(order);
                        const normalizedStatus =
                            normalizeStatus(status);

                        const detalles = getDetails(order);

                        const isExpanded =
                            String(expandedOrderId) === String(id);

                        const detail = orderDetails[id];
                        const displayedDetails = detail
                            ? getDetails(detail)
                            : detalles;

                        const isCancelling =
                            String(cancellingId) === String(id);

                        const isLoadingDetail =
                            String(detailLoadingId) === String(id);

                        return (
                            <article
                                className="order-card"
                                key={id}
                            >

                                {/* ENCABEZADO DEL PEDIDO */}
                                <div className="order-header">
                                    <div>
                                        <h2>Pedido #{folio}</h2>

                                        <p>
                                            Fecha:{" "}
                                            {formatDate(
                                                getValue(
                                                    order,
                                                    "fecha",
                                                    "Fecha"
                                                )
                                            )}
                                        </p>
                                    </div>

                                    <span
                                        className={`order-status ${normalizedStatus}`}
                                    >
                                        {status}
                                    </span>
                                </div>

                                {/* INFORMACIÓN GENERAL */}
                                <div className="order-information">

                                    <div>
                                        <span>Método de pago</span>

                                        <strong>
                                            {getValue(
                                                order,
                                                "metodoPago",
                                                "MetodoPago",
                                                "No especificado"
                                            )}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Productos</span>

                                        <strong>
                                            {detalles.length}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Total</span>

                                        <strong>
                                            {formatCurrency(
                                                getValue(
                                                    order,
                                                    "total",
                                                    "Total",
                                                    0
                                                )
                                            )}
                                        </strong>
                                    </div>

                                </div>

                                {/* DETALLE DEL PEDIDO */}
                                {isExpanded && (
                                    <div className="order-details">

                                        <h3>Productos del pedido</h3>

                                        {displayedDetails.length === 0 ? (
                                            <p>
                                                No hay detalles disponibles.
                                            </p>
                                        ) : (
                                            displayedDetails.map(
                                                (item, index) => {
                                                    const productId =
                                                        getValue(
                                                            item,
                                                            "productoId",
                                                            "ProductoId"
                                                        );

                                                    const name =
                                                        getValue(
                                                            item,
                                                            "nombreProducto",
                                                            "NombreProducto",
                                                            "Producto"
                                                        );

                                                    const quantity =
                                                        getValue(
                                                            item,
                                                            "cantidad",
                                                            "Cantidad",
                                                            0
                                                        );

                                                    const subtotal =
                                                        getValue(
                                                            item,
                                                            "subtotal",
                                                            "Subtotal",
                                                            0
                                                        );

                                                    const price =
                                                        getValue(
                                                            item,
                                                            "precioUnitario",
                                                            "PrecioUnitario",
                                                            0
                                                        );

                                                    return (
                                                        <div
                                                            className="order-product"
                                                            key={
                                                                productId ??
                                                                index
                                                            }
                                                        >
                                                            <div>
                                                                <strong>
                                                                    {name}
                                                                </strong>

                                                                <p>
                                                                    Cantidad:{" "}
                                                                    {quantity}
                                                                    {" · "}
                                                                    Precio unitario:{" "}
                                                                    {formatCurrency(
                                                                        price
                                                                    )}
                                                                </p>
                                                            </div>

                                                            <span>
                                                                {formatCurrency(
                                                                    subtotal
                                                                )}
                                                            </span>
                                                        </div>
                                                    );
                                                }
                                            )
                                        )}

                                        <div className="order-breakdown">

                                            <div>
                                                <span>Subtotal</span>

                                                <strong>
                                                    {formatCurrency(
                                                        getValue(
                                                            order,
                                                            "subtotal",
                                                            "Subtotal",
                                                            0
                                                        )
                                                    )}
                                                </strong>
                                            </div>

                                            <div>
                                                <span>Envío</span>

                                                <strong>
                                                    {formatCurrency(
                                                        getValue(
                                                            order,
                                                            "costoEnvio",
                                                            "CostoEnvio",
                                                            0
                                                        )
                                                    )}
                                                </strong>
                                            </div>

                                            <div className="order-breakdown-total">
                                                <span>Total</span>

                                                <strong>
                                                    {formatCurrency(
                                                        getValue(
                                                            order,
                                                            "total",
                                                            "Total",
                                                            0
                                                        )
                                                    )}
                                                </strong>
                                            </div>

                                        </div>
                                    </div>
                                )}

                                {/* ACCIONES */}
                                <div className="order-actions">

                                    <button
                                        type="button"
                                        className="order-detail-button"
                                        onClick={() =>
                                            handleViewDetails(order)
                                        }
                                        disabled={
                                            isLoadingDetail || isCancelling
                                        }
                                    >
                                        {isLoadingDetail
                                            ? "CARGANDO..."
                                            : isExpanded
                                                ? "OCULTAR DETALLE"
                                                : "VER DETALLE"}
                                    </button>

                                    {normalizedStatus === "pendiente" && (
                                        <button
                                            type="button"
                                            className="order-cancel-button"
                                            onClick={() =>
                                                handleCancelOrder(order)
                                            }
                                            disabled={
                                                isCancelling ||
                                                isLoadingDetail
                                            }
                                        >
                                            {isCancelling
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


import { useCallback, useEffect, useState } from "react";

import pedidoService from "../services/pedidoService";
import { useToast } from "../context/ToastContext";

import "../Styles/MyOrders.css";

function formatCurrency(amount) {
    return new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
    }).format(Number(amount) || 0);
}

function formatDate(value) {
    if (!value) return "Fecha no disponible";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Fecha no disponible";
    }

    return date.toLocaleDateString("es-MX", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
}

function formatFolio(folio) {
    if (folio === null || folio === undefined) {
        return "Sin folio";
    }

    const value = String(folio);

    return value.startsWith("CG-")
        ? value
        : `CG-${value.padStart(4, "0")}`;
}

function normalizeStatus(status) {
    const normalized = String(status ?? "pendiente")
        .trim()
        .toLowerCase();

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
}

function getValue(object, camel, pascal, fallback = null) {
    return object?.[camel] ?? object?.[pascal] ?? fallback;
}

function MyOrders() {
    const { showToast } = useToast();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [expandedOrderId, setExpandedOrderId] = useState(null);
    const [detailLoadingId, setDetailLoadingId] = useState(null);
    const [orderDetails, setOrderDetails] = useState({});

    const [cancellingId, setCancellingId] = useState(null);

    // Consultar el historial de pedidos.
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
            console.error("Error al consultar pedidos:", err);

            setError(
                err.message || "No se pudieron consultar tus pedidos."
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

    const getOrderId = (order) =>
        getValue(order, "id", "Id");

    const getFolio = (order) =>
        getValue(order, "folio", "Folio") ?? getOrderId(order);

    const getStatus = (order) =>
        getValue(order, "estado", "Estado", "Pendiente");

    const getDetails = (order) =>
        getValue(order, "detalles", "Detalles", []) || [];

    // Consultar el detalle individual de un pedido.
    const handleViewDetails = async (order) => {
        const id = getOrderId(order);

        if (id == null) return;

        if (String(expandedOrderId) === String(id)) {
            setExpandedOrderId(null);
            return;
        }

        // Reutilizar el detalle si ya fue consultado.
        if (orderDetails[id]) {
            setExpandedOrderId(id);
            return;
        }

        try {
            setDetailLoadingId(id);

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
            console.error("Error al consultar detalle:", err);

            showToast(
                err.message || "No se pudo consultar el detalle del pedido.",
                "error"
            );
        } finally {
            setDetailLoadingId(null);
        }
    };

    // Cancelar un pedido pendiente.
    const handleCancelOrder = async (order) => {
        const id = getOrderId(order);

        if (
            id == null ||
            normalizeStatus(getStatus(order)) !== "pendiente"
        ) {
            return;
        }

        const confirmed = window.confirm(
            `¿Deseas cancelar el pedido ${formatFolio(getFolio(order))}?`
        );

        if (!confirmed) return;

        try {
            setCancellingId(id);

            await pedidoService.cancelar(id);

            showToast(
                "El pedido se canceló correctamente.",
                "success"
            );

            // Actualizar el historial desde la API.
            setOrderDetails((previous) => {
                const updated = { ...previous };
                delete updated[id];
                return updated;
            });

            await loadOrders();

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

            {/* CARGA */}
            {loading && (
                <p className="orders-message">
                    Consultando tus pedidos...
                </p>
            )}

            {/* ERROR */}
            {!loading && error && (
                <div className="orders-message orders-error">
                    <p>{error}</p>

                    <button
                        type="button"
                        onClick={loadOrders}
                    >
                        REINTENTAR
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
                        const normalizedStatus = normalizeStatus(status);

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

                        const totalProducts = detalles.reduce(
                            (total, item) =>
                                total +
                                Number(
                                    getValue(item, "cantidad", "Cantidad", 0)
                                ),
                            0
                        );

                        return (
                            <article
                                className="order-card"
                                key={id}
                            >

                                {/* ENCABEZADO DEL PEDIDO */}
                                <div className="order-header">
                                    <div>
                                        <h2>
                                            Pedido #{formatFolio(folio)}
                                        </h2>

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
                                            {totalProducts}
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

                                        {isLoadingDetail ? (
                                            <p>
                                                Consultando detalle...
                                            </p>
                                        ) : displayedDetails.length > 0 ? (
                                            <>
                                                {displayedDetails.map(
                                                    (item, index) => (
                                                        <div
                                                            className="order-product"
                                                            key={
                                                                getValue(
                                                                    item,
                                                                    "productoId",
                                                                    "ProductoId"
                                                                ) ?? index
                                                            }
                                                        >
                                                            <div>
                                                                <strong>
                                                                    {getValue(
                                                                        item,
                                                                        "nombreProducto",
                                                                        "NombreProducto",
                                                                        "Producto"
                                                                    )}
                                                                </strong>

                                                                <p>
                                                                    Cantidad:{" "}
                                                                    {getValue(
                                                                        item,
                                                                        "cantidad",
                                                                        "Cantidad",
                                                                        0
                                                                    )}
                                                                </p>

                                                                <p>
                                                                    Precio unitario:{" "}
                                                                    {formatCurrency(
                                                                        getValue(
                                                                            item,
                                                                            "precioUnitario",
                                                                            "PrecioUnitario",
                                                                            0
                                                                        )
                                                                    )}
                                                                </p>
                                                            </div>

                                                            <span>
                                                                {formatCurrency(
                                                                    getValue(
                                                                        item,
                                                                        "subtotal",
                                                                        "Subtotal",
                                                                        0
                                                                    )
                                                                )}
                                                            </span>
                                                        </div>
                                                    )
                                                )}

                                                <div className="order-breakdown">
                                                    <div>
                                                        <span>Subtotal</span>

                                                        <strong>
                                                            {formatCurrency(
                                                                getValue(
                                                                    detail || order,
                                                                    "subtotal",
                                                                    "Subtotal",
                                                                    0
                                                                )
                                                            )}
                                                        </strong>
                                                    </div>

                                                    <div>
                                                        <span>Costo de envío</span>

                                                        <strong>
                                                            {Number(
                                                                getValue(
                                                                    detail || order,
                                                                    "costoEnvio",
                                                                    "CostoEnvio",
                                                                    0
                                                                )
                                                            ) === 0
                                                                ? "Gratis"
                                                                : formatCurrency(
                                                                    getValue(
                                                                        detail || order,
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
                                                                    detail || order,
                                                                    "total",
                                                                    "Total",
                                                                    0
                                                                )
                                                            )}
                                                        </strong>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <p>
                                                No hay detalles disponibles.
                                            </p>
                                        )}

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

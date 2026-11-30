import { useEffect, useState } from "react";
import adminService from "../services/adminService";
import "../Styles/AdminOrders.css";

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState("todos");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    // Carga los pedidos desde la API
    const loadOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await adminService.obtenerPedidos();

            const data = Array.isArray(response)
                ? response
                : response?.data ||
                  response?.pedidos ||
                  response?.items ||
                  [];

            setOrders(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message || "No se pudieron cargar los pedidos.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
    // Carga los pedidos al entrar a la sección administrativa.
    // eslint-disable-next-line react-hooks/set-state-in-effect
        loadOrders();
    }, []);

    const getId = (order) => order.id ?? order.pedidoId;

    const getCustomer = (order) =>
        order.clienteNombre ??
        order.nombreCliente ??
        order.cliente?.nombre ??
        order.usuario?.nombre ??
        "Cliente";

    const getTotal = (order) =>
        order.total ?? order.totalPedido ?? order.monto ?? 0;

    // Normaliza los estados devueltos por la API
    const normalizeStatus = (value) => {
        const status = String(value ?? "pendiente")
            .trim()
            .toLowerCase();

        const aliases = {
            pending: "pendiente",
            paid: "pagado",
            shipped: "enviado",
            delivered: "entregado",
            cancelled: "cancelado",
            canceled: "cancelado",
        };

        return aliases[status] || status;
    };

    const getStatus = (order) =>
        normalizeStatus(order.estado ?? order.status ?? "pendiente");

    const getDate = (order) => {
        const date =
            order.fecha ??
            order.fechaPedido ??
            order.createdAt;

        if (!date) return "Sin fecha";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Sin fecha";
        }

        return parsedDate.toLocaleDateString("es-MX", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const formatCurrency = (amount) =>
        new Intl.NumberFormat("es-MX", {
            style: "currency",
            currency: "MXN",
        }).format(Number(amount) || 0);

    // Filtra los pedidos por estado
    const filteredOrders = orders.filter((order) => {
        if (filter === "todos") return true;
        return getStatus(order) === filter;
    });

    // Etiquetas visibles de los estados
    const getStatusLabel = (status) => {
        const labels = {
            pendiente: "Pendiente",
            pagado: "Pagado",
            enviado: "Enviado",
            entregado: "Entregado",
            cancelado: "Cancelado",
        };

        return labels[normalizeStatus(status)] || status;
    };

    // Estados en el formato que espera la API
    const apiStatusValues = {
        pendiente: "Pendiente",
        pagado: "Pagado",
        enviado: "Enviado",
        entregado: "Entregado",
        cancelado: "Cancelado",
    };

    // Transiciones permitidas por el backend
    const allowedTransitions = {
        pendiente: ["pagado", "cancelado"],
        pagado: ["enviado", "cancelado"],
        enviado: ["entregado"],
        entregado: [],
        cancelado: [],
    };

    // Actualiza el estado de un pedido
    const handleStatusChange = async (order, selectedStatus) => {
        const id = getId(order);
        const normalizedStatus = normalizeStatus(selectedStatus);
        const apiStatus = apiStatusValues[normalizedStatus];
        const previousStatus = getStatus(order);

        if (!id || !apiStatus) {
            alert(
                "No se pudo identificar el pedido o el estado seleccionado."
            );
            return;
        }

        // Evita enviar una actualización innecesaria
        if (normalizedStatus === previousStatus) {
            return;
        }

        // Validar transición permitida por el backend
        const allowed = allowedTransitions[previousStatus] || [];

        if (!allowed.includes(normalizedStatus)) {
            alert(
                `No se puede cambiar un pedido de ${getStatusLabel(
                    previousStatus
                )} a ${getStatusLabel(normalizedStatus)}.`
            );
            return;
        }

        try {
            setUpdatingId(id);

            // Enviar estado con el formato esperado por la API
            await adminService.actualizarEstadoPedido(id, apiStatus);

            // Sincroniza los datos después de actualizar
            await loadOrders();
        } catch (err) {
            alert(
                `No se pudo actualizar el pedido.\n\n${
                    err.message || "Error desconocido"
                }\n\nEl estado original se ha conservado.`
            );
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <section className="admin-orders">
            <header className="admin-orders-header">
                <div>
                    <h1>Pedidos</h1>
                    <p>
                        Consulta y administra los pedidos de la tienda.
                    </p>
                </div>

                <button
                    className="admin-orders-refresh"
                    onClick={loadOrders}
                    disabled={loading || updatingId !== null}
                >
                    {loading ? "Cargando..." : "Actualizar"}
                </button>
            </header>

            <div className="admin-orders-summary">
                <article className="admin-orders-stat">
                    <span>Total de pedidos</span>
                    <strong>{orders.length}</strong>
                </article>

                <article className="admin-orders-stat">
                    <span>Pendientes</span>
                    <strong>
                        {
                            orders.filter(
                                (order) =>
                                    getStatus(order) === "pendiente"
                            ).length
                        }
                    </strong>
                </article>

                <article className="admin-orders-stat">
                    <span>Pagados</span>
                    <strong>
                        {
                            orders.filter(
                                (order) =>
                                    getStatus(order) === "pagado"
                            ).length
                        }
                    </strong>
                </article>

                <article className="admin-orders-stat">
                    <span>Entregados</span>
                    <strong>
                        {
                            orders.filter(
                                (order) =>
                                    getStatus(order) === "entregado"
                            ).length
                        }
                    </strong>
                </article>
            </div>

            <div className="admin-orders-filters">
                <label htmlFor="order-filter">
                    Filtrar por estado
                </label>

                <select
                    id="order-filter"
                    value={filter}
                    onChange={(event) =>
                        setFilter(event.target.value)
                    }
                >
                    <option value="todos">Todos</option>
                    <option value="pendiente">Pendientes</option>
                    <option value="pagado">Pagados</option>
                    <option value="enviado">Enviados</option>
                    <option value="entregado">Entregados</option>
                    <option value="cancelado">Cancelados</option>
                </select>
            </div>

            {loading && (
                <div className="admin-orders-message">
                    Cargando pedidos...
                </div>
            )}

            {error && !loading && (
                <div className="admin-orders-error">
                    <p>{error}</p>
                    <button onClick={loadOrders}>
                        Reintentar
                    </button>
                </div>
            )}

            {!loading &&
                !error &&
                filteredOrders.length === 0 && (
                    <div className="admin-orders-message">
                        No hay pedidos para mostrar.
                    </div>
                )}

            {!loading &&
                !error &&
                filteredOrders.length > 0 && (
                    <div className="admin-orders-table-container">
                        <table className="admin-orders-table">
                            <thead>
                                <tr>
                                    <th>Pedido</th>
                                    <th>Cliente</th>
                                    <th>Fecha</th>
                                    <th>Total</th>
                                    <th>Estado</th>
                                    <th>Actualizar estado</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredOrders.map((order) => {
                                    const id = getId(order);
                                    const status = getStatus(order);
                                    const nextStatuses =
                                        allowedTransitions[status] || [];

                                    return (
                                        <tr key={id}>
                                            <td>#{id}</td>

                                            <td>
                                                {getCustomer(order)}
                                            </td>

                                            <td>
                                                {getDate(order)}
                                            </td>

                                            <td>
                                                {formatCurrency(
                                                    getTotal(order)
                                                )}
                                            </td>

                                            <td>
                                                <span
                                                    className={`admin-order-status ${status}`}
                                                >
                                                    {getStatusLabel(
                                                        status
                                                    )}
                                                </span>
                                            </td>

                                            <td>
                                                <select
                                                    value={status}
                                                    disabled={
                                                        updatingId === id ||
                                                        loading ||
                                                        nextStatuses.length ===
                                                            0
                                                    }
                                                    onChange={(event) =>
                                                        handleStatusChange(
                                                            order,
                                                            event.target.value
                                                        )
                                                    }
                                                >
                                                    <option value={status}>
                                                        {getStatusLabel(
                                                            status
                                                        )}
                                                    </option>

                                                    {nextStatuses.map(
                                                        (nextStatus) => (
                                                            <option
                                                                key={nextStatus}
                                                                value={nextStatus}
                                                            >
                                                                {getStatusLabel(
                                                                    nextStatus
                                                                )}
                                                            </option>
                                                        )
                                                    )}
                                                </select>

                                                {updatingId === id && (
                                                    <small>
                                                        Actualizando...
                                                    </small>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
        </section>
    );
}

export default AdminOrders;
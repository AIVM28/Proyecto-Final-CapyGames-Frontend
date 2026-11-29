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
                : response?.data || response?.pedidos || response?.items || [];

            setOrders(data);
        } catch (err) {
            setError(err.message || "No se pudieron cargar los pedidos.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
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

    const getStatus = (order) =>
        (order.estado ?? order.status ?? "pendiente").toLowerCase();

    const getDate = (order) => {
        const date = order.fecha ?? order.fechaPedido ?? order.createdAt;

        if (!date) return "Sin fecha";

        return new Date(date).toLocaleDateString("es-MX", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const filteredOrders = orders.filter((order) => {
        if (filter === "todos") return true;
        return getStatus(order) === filter;
    });

    const formatCurrency = (amount) =>
        new Intl.NumberFormat("es-MX", {
            style: "currency",
            currency: "MXN",
        }).format(Number(amount) || 0);

    // Actualiza el estado de un pedido
    const handleStatusChange = async (order, newStatus) => {
        const id = getId(order);

        try {
            setUpdatingId(id);

            await adminService.actualizarEstadoPedido(id, newStatus);

            await loadOrders();
        } catch (err) {
            alert(err.message || "No se pudo actualizar el pedido.");
        } finally {
            setUpdatingId(null);
        }
    };

    const getStatusLabel = (status) => {
        const labels = {
            pendiente: "Pendiente",
            procesando: "Procesando",
            enviado: "Enviado",
            entregado: "Entregado",
            cancelado: "Cancelado",
        };

        return labels[status] || status;
    };

    return (
        <section className="admin-orders">
            <header className="admin-orders-header">
                <div>
                    <h1>Pedidos</h1>
                    <p>Consulta y administra los pedidos de la tienda.</p>
                </div>

                <button
                    className="admin-orders-refresh"
                    onClick={loadOrders}
                    disabled={loading}
                >
                    Actualizar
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
                        {orders.filter(
                            (order) => getStatus(order) === "pendiente"
                        ).length}
                    </strong>
                </article>

                <article className="admin-orders-stat">
                    <span>Procesando</span>
                    <strong>
                        {orders.filter(
                            (order) => getStatus(order) === "procesando"
                        ).length}
                    </strong>
                </article>

                <article className="admin-orders-stat">
                    <span>Entregados</span>
                    <strong>
                        {orders.filter(
                            (order) => getStatus(order) === "entregado"
                        ).length}
                    </strong>
                </article>
            </div>

            <div className="admin-orders-filters">
                <label htmlFor="order-filter">Filtrar por estado</label>

                <select
                    id="order-filter"
                    value={filter}
                    onChange={(event) => setFilter(event.target.value)}
                >
                    <option value="todos">Todos</option>
                    <option value="pendiente">Pendientes</option>
                    <option value="procesando">Procesando</option>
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
                    <button onClick={loadOrders}>Reintentar</button>
                </div>
            )}

            {!loading && !error && filteredOrders.length === 0 && (
                <div className="admin-orders-message">
                    No hay pedidos para mostrar.
                </div>
            )}

            {!loading && !error && filteredOrders.length > 0 && (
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

                                return (
                                    <tr key={id}>
                                        <td>#{id}</td>
                                        <td>{getCustomer(order)}</td>
                                        <td>{getDate(order)}</td>
                                        <td>{formatCurrency(getTotal(order))}</td>
                                        <td>
                                            <span
                                                className={`admin-order-status ${status}`}
                                            >
                                                {getStatusLabel(status)}
                                            </span>
                                        </td>
                                        <td>
                                            <select
                                                value={status}
                                                disabled={updatingId === id}
                                                onChange={(event) =>
                                                    handleStatusChange(
                                                        order,
                                                        event.target.value
                                                    )
                                                }
                                            >
                                                <option value="pendiente">
                                                    Pendiente
                                                </option>
                                                <option value="procesando">
                                                    Procesando
                                                </option>
                                                <option value="enviado">
                                                    Enviado
                                                </option>
                                                <option value="entregado">
                                                    Entregado
                                                </option>
                                                <option value="cancelado">
                                                    Cancelado
                                                </option>
                                            </select>

                                            {updatingId === id && (
                                                <small>Actualizando...</small>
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

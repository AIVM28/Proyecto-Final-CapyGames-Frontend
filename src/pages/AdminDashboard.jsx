
import { useEffect, useState } from "react";
import adminService from "../services/adminService";
import productService from "../services/productService";
import "../Styles/AdminDashboard.css";

function AdminDashboard() {
    const [summary, setSummary] = useState(null);
    const [orders, setOrders] = useState([]);
    const [lowStock, setLowStock] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Obtiene la información del panel
    const loadDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const [summaryResponse, ordersResponse, productsResponse] =
                await Promise.all([
                    adminService.obtenerResumen(),
                    adminService.obtenerPedidos(),
                    productService.obtenerTodos(),
                ]);

            const summaryData =
                summaryResponse?.data ||
                summaryResponse?.resumen ||
                summaryResponse;

            const ordersData = Array.isArray(ordersResponse)
                ? ordersResponse
                : ordersResponse?.data ||
                  ordersResponse?.pedidos ||
                  ordersResponse?.items ||
                  [];

            const productsData = Array.isArray(productsResponse)
                ? productsResponse
                : productsResponse?.data ||
                  productsResponse?.productos ||
                  productsResponse?.items ||
                  [];

            setSummary(summaryData);
            setOrders(ordersData);
            setProducts(productsData);

            // Identifica productos activos con cinco unidades o menos
            setLowStock(
                productsData.filter(
                    (product) =>
                        Number(product.stock) <= 5 &&
                        product.activo !== false &&
                        product.activa !== false
                )
            );
        } catch (err) {
            setError(err.message || "No se pudo cargar el dashboard.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
    // Carga los indicadores del panel al entrar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
        loadDashboard();
    }, []);

    // Si el resumen de la API devuelve 0, utiliza la lista real de productos
    const totalProductsFromSummary = Number(
        summary?.totalProductos ??
        summary?.productos ??
        summary?.cantidadProductos ??
        0
    );

    const totalProducts =
        totalProductsFromSummary > 0
            ? totalProductsFromSummary
            : products.length;

    const totalOrders =
        summary?.totalPedidos ??
        summary?.pedidos ??
        summary?.cantidadPedidos ??
        orders.length;

    const totalSales =
        summary?.totalVentas ??
        summary?.ventas ??
        summary?.ingresos ??
        summary?.ventasTotales ??
        0;

    const pendingOrders =
        summary?.pedidosPendientes ??
        summary?.pendientes ??
        orders.filter((order) =>
            ["pendiente", "pending"].includes(
                (order.estado || "").toLowerCase()
            )
        ).length;

    const formatCurrency = (value) =>
        new Intl.NumberFormat("es-MX", {
            style: "currency",
            currency: "MXN",
        }).format(Number(value) || 0);

    const getOrderId = (order) =>
        order.id ?? order.pedidoId ?? order.numeroPedido ?? "—";

    const getCustomer = (order) =>
        order.clienteNombre ??
        order.nombreCliente ??
        order.cliente?.nombre ??
        order.usuario?.nombre ??
        "Cliente";

    const getOrderTotal = (order) =>
        order.total ?? order.totalPedido ?? order.monto ?? 0;

    if (loading) {
        return (
            <section className="admin-dashboard">
                <div className="admin-dashboard-message">
                    Cargando dashboard...
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="admin-dashboard">
                <div className="admin-dashboard-error">
                    <h2>No se pudo cargar el dashboard</h2>
                    <p>{error}</p>
                    <button onClick={loadDashboard}>Reintentar</button>
                </div>
            </section>
        );
    }

    return (
        <section className="admin-dashboard">
            <header className="admin-dashboard-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Resumen general de CapyGames.</p>
                </div>

                <button
                    className="admin-dashboard-refresh"
                    onClick={loadDashboard}
                    disabled={loading}
                >
                    Actualizar
                </button>
            </header>

            <div className="admin-dashboard-stats">
                <article className="admin-dashboard-stat">
                    <span>Total de productos</span>
                    <strong>{totalProducts}</strong>
                </article>

                <article className="admin-dashboard-stat">
                    <span>Total de pedidos</span>
                    <strong>{totalOrders}</strong>
                </article>

                <article className="admin-dashboard-stat">
                    <span>Ventas totales</span>
                    <strong>{formatCurrency(totalSales)}</strong>
                </article>

                <article className="admin-dashboard-stat">
                    <span>Pedidos pendientes</span>
                    <strong>{pendingOrders}</strong>
                </article>
            </div>

            <div className="admin-dashboard-sections">
                <section className="admin-dashboard-panel">
                    <div className="admin-dashboard-panel-header">
                        <h2>Pedidos recientes</h2>
                    </div>

                    {orders.length === 0 ? (
                        <p className="admin-dashboard-empty">
                            No hay pedidos disponibles.
                        </p>
                    ) : (
                        <div className="admin-dashboard-orders">
                            {orders.slice(0, 5).map((order, index) => (
                                <article
                                    className="admin-dashboard-order"
                                    key={getOrderId(order) ?? index}
                                >
                                    <div>
                                        <strong>
                                            Pedido #{getOrderId(order)}
                                        </strong>
                                        <span>{getCustomer(order)}</span>
                                    </div>

                                    <div className="admin-dashboard-order-info">
                                        <strong>
                                            {formatCurrency(getOrderTotal(order))}
                                        </strong>
                                        <span>
                                            {order.estado || "Sin estado"}
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                <section className="admin-dashboard-panel">
                    <div className="admin-dashboard-panel-header">
                        <h2>Stock bajo</h2>
                        <span className="admin-dashboard-stock-count">
                            {lowStock.length}
                        </span>
                    </div>

                    {lowStock.length === 0 ? (
                        <p className="admin-dashboard-empty">
                            No hay productos con stock bajo.
                        </p>
                    ) : (
                        <div className="admin-dashboard-stock-list">
                            {lowStock.slice(0, 8).map((product) => (
                                <article
                                    className="admin-dashboard-stock-item"
                                    key={product.id}
                                >
                                    <div>
                                        <strong>{product.nombre}</strong>
                                        <span>
                                            ID: {product.id}
                                        </span>
                                    </div>

                                    <span className="admin-dashboard-stock-badge">
                                        {product.stock} unidades
                                    </span>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </section>
    );
}

export default AdminDashboard;

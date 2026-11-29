import "../Styles/AdminDashboard.css";


function AdminDashboard() {

    // Datos provisionales para el diseño
    const resumen = {
        totalPedidos: 128,
        ventasTotales: 45890,
        productosStockBajo: 4
    };

    const pedidos = [
        {
            id: 1,
            folio: "CG-0001",
            cliente: "María González",
            total: 1398,
            estado: "Pendiente"
        },
        {
            id: 2,
            folio: "CG-0002",
            cliente: "Carlos López",
            total: 899,
            estado: "Enviado"
        },
        {
            id: 3,
            folio: "CG-0003",
            cliente: "Ana Martínez",
            total: 699,
            estado: "Entregado"
        }
    ];

    const productosBajoStock = [
        {
            id: 1,
            nombre: "DOOM Eternal",
            stock: 3
        },
        {
            id: 2,
            nombre: "Elden Ring",
            stock: 5
        },
        {
            id: 3,
            nombre: "Resident Evil 4",
            stock: 2
        }
    ];

    return (
        <main className="admin-dashboard">

            <header className="admin-heading">

                <div>
                    <span>CAPYGAMES / ADMINISTRACIÓN</span>

                    <h1>Panel de administración</h1>

                    <p>
                        Resumen general de tu tienda.
                    </p>
                </div>

            </header>

            {/* INDICADORES */}
            <section className="admin-stats">

                <article className="admin-stat-card">

                    <div className="admin-stat-icon">
                        <span>▣</span>
                    </div>

                    <p>Total de pedidos</p>

                    <h2>{resumen.totalPedidos}</h2>

                </article>

                <article className="admin-stat-card">

                    <div className="admin-stat-icon">
                        <span>$</span>
                    </div>

                    <p>Ventas totales</p>

                    <h2>
                        ${resumen.ventasTotales.toLocaleString("es-MX")}
                    </h2>

                </article>

                <article className="admin-stat-card">

                    <div className="admin-stat-icon">
                        <span>▤</span>
                    </div>

                    <p>Productos con stock bajo</p>

                    <h2>{resumen.productosStockBajo}</h2>

                </article>

            </section>

            {/* INFORMACIÓN ADMINISTRATIVA */}
            <section className="admin-content">

                {/* PEDIDOS RECIENTES */}
                <div className="admin-panel">

                    <h2>Pedidos recientes</h2>

                    <div className="admin-table-container">

                        <table className="admin-table">

                            <thead>
                                <tr>
                                    <th>Folio</th>
                                    <th>Cliente</th>
                                    <th>Total</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>

                            <tbody>

                                {pedidos.map((pedido) => (

                                    <tr key={pedido.id}>

                                        <td>{pedido.folio}</td>

                                        <td>{pedido.cliente}</td>

                                        <td>
                                            ${pedido.total.toFixed(2)}
                                        </td>

                                        <td>
                                            <span className={
                                                `admin-order-status ${pedido.estado.toLowerCase()}`
                                            }>
                                                {pedido.estado}
                                            </span>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

                {/* STOCK BAJO */}
                <div className="admin-panel">

                    <h2>Productos con stock bajo</h2>

                    <div className="admin-stock-list">

                        {productosBajoStock.map((producto) => (

                            <div
                                className="admin-stock-item"
                                key={producto.id}
                            >

                                <div>
                                    <h3>{producto.nombre}</h3>
                                    <p>Inventario disponible</p>
                                </div>

                                <strong>
                                    {producto.stock} unidades
                                </strong>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

        </main>
    );
}

export default AdminDashboard;

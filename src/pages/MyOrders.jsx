
import orders from "../data/orders";
import "../Styles/MyOrders.css";

function MyOrders() {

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

            {/* LISTADO DE PEDIDOS */}
            <section className="orders-list">

                {orders.map((order) => (

                    <article className="order-card" key={order.id}>

                        {/* ENCABEZADO DEL PEDIDO */}
                        <div className="order-header">

                            <div>

                                <h2>Pedido #{order.folio}</h2>

                                <p>
                                    Fecha: {order.fecha}
                                </p>

                            </div>

                            <span className={
                                `order-status ${order.estado.toLowerCase()}`
                            }>
                                {order.estado}
                            </span>

                        </div>

                        {/* INFORMACIÓN */}
                        <div className="order-information">

                            <div>
                                <span>Método de pago</span>
                                <strong>{order.metodoPago}</strong>
                            </div>

                            <div>
                                <span>Productos</span>
                                <strong>{order.detalles.length}</strong>
                            </div>

                            <div>
                                <span>Total</span>
                                <strong>
                                    ${order.total.toFixed(2)}
                                </strong>
                            </div>

                        </div>

                        {/* DETALLES DEL PEDIDO */}
                        <div className="order-details">

                            <h3>Productos del pedido</h3>

                            {order.detalles.map((detalle) => (

                                <div
                                    className="order-product"
                                    key={detalle.id}
                                >

                                    <div>

                                        <strong>{detalle.nombre}</strong>

                                        <p>
                                            Cantidad: {detalle.cantidad}
                                        </p>

                                    </div>

                                    <span>
                                        ${detalle.subtotal.toFixed(2)}
                                    </span>

                                </div>

                            ))}

                        </div>

                        {/* ACCIONES */}
                        <div className="order-actions">

                            <button
                                type="button"
                                className="order-detail-button"
                            >
                                VER DETALLE
                            </button>

                            {order.estado === "Pendiente" && (

                                <button
                                    type="button"
                                    className="order-cancel-button"
                                >
                                    CANCELAR PEDIDO
                                </button>

                            )}

                        </div>

                    </article>

                ))}

            </section>

        </main>
    );
}

export default MyOrders;

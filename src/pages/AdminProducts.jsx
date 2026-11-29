
import products from "../data/products";
import categories from "../data/categorias";
import { Link } from "react-router";

import "../Styles/AdminProducts.css";

function AdminProducts() {

    return (
        <main className="admin-products">

            {/* ENCABEZADO */}
            <div className="admin-products-heading">

                <div>
                    <span>ADMINISTRACIÓN / INVENTARIO</span>

                    <h1>Gestión de productos</h1>

                    <p>
                        Administra el catálogo de videojuegos de CapyGames.
                    </p>
                </div>

                <Link
                    to="/admin/productos/nuevo"
                    className="admin-add-product"
                >
                    + NUEVO PRODUCTO
                </Link>

            </div>

            {/* CONTROLES */}
            <section className="admin-products-controls">

                <input
                    type="text"
                    placeholder="Buscar producto por nombre..."
                />

                <select defaultValue="">
                    <option value="">Todas las categorías</option>

                    {categories.map((category) => (
                        <option
                            value={category.id}
                            key={category.id}
                        >
                            {category.nombre}
                        </option>
                    ))}
                </select>

                <select defaultValue="todos">
                    <option value="todos">Todos los estados</option>
                    <option value="activo">Activos</option>
                    <option value="inactivo">Inactivos</option>
                </select>

            </section>

            {/* TABLA */}
            <section className="admin-products-panel">

                <div className="admin-products-table-heading">

                    <div>
                        <h2>Productos registrados</h2>

                        <p>
                            {products.length} productos en el catálogo
                        </p>
                    </div>

                </div>

                <div className="admin-products-table-container">

                    <table className="admin-products-table">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Producto</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>

                            {products.map((product) => {

                                const categoria = categories.find(
                                    (item) => item.id === product.categoriaId
                                );

                                return (
                                    <tr key={product.id}>

                                        <td>#{product.id}</td>

                                        <td>
                                            <strong>
                                                {product.nombre}
                                            </strong>
                                        </td>

                                        <td>
                                            {categoria
                                                ? categoria.nombre
                                                : "Sin categoría"}
                                        </td>

                                        <td>
                                            ${Number(product.precio).toFixed(2)}
                                        </td>

                                        <td>
                                            <span className={
                                                `admin-stock-value ${
                                                    product.stock <= 5
                                                        ? "low-stock"
                                                        : ""
                                                }`
                                            }>
                                                {product.stock}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={
                                                product.activo
                                                    ? "admin-product-active"
                                                    : "admin-product-inactive"
                                            }>
                                                {product.activo
                                                    ? "Activo"
                                                    : "Inactivo"}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="admin-product-actions">

                                                <Link
                                                    to={`/admin/productos/${product.id}/editar`}
                                                    className="admin-edit-product"
                                                >
                                                    Editar
                                                </Link>

                                                <button
                                                    type="button"
                                                    className="admin-disable-product"
                                                >
                                                    Desactivar
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                );
                            })}

                        </tbody>

                    </table>

                </div>

            </section>

        </main>
    );
}

export default AdminProducts;

import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router";

import productService from "../services/productService";
import categoryService from "../services/categoryService";

import "../Styles/AdminProducts.css";

const extraerLista = (respuesta) => {
        if (Array.isArray(respuesta)) return respuesta;
        if (Array.isArray(respuesta?.data)) return respuesta.data;
        if (Array.isArray(respuesta?.productos)) return respuesta.productos;
        if (Array.isArray(respuesta?.categorias)) return respuesta.categorias;
        if (Array.isArray(respuesta?.items)) return respuesta.items;
        return [];
    };
function AdminProducts() {
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [filtroCategoria, setFiltroCategoria] = useState("todas");
    const [filtroEstado, setFiltroEstado] = useState("todos");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [procesandoId, setProcesandoId] = useState(null);

    const cargarDatos = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const [productosRespuesta, categoriasRespuesta] =
                await Promise.all([
                    productService.obtenerTodos(),
                    categoryService.obtenerTodas(),
                ]);

            setProductos(extraerLista(productosRespuesta));
            setCategorias(extraerLista(categoriasRespuesta));
        } catch (err) {
            setError(err.message || "No fue posible cargar los productos.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
    Promise.resolve().then(cargarDatos);
}, [cargarDatos]);

    const productosFiltrados = useMemo(() => {
        return productos.filter((producto) => {
            const nombre = (producto.nombre || "").toLowerCase();
            const coincideBusqueda = nombre.includes(busqueda.toLowerCase());

            const coincideCategoria =
                filtroCategoria === "todas" ||
                String(producto.categoriaId) === filtroCategoria;

            const activo = producto.activo !== false;
            const coincideEstado =
                filtroEstado === "todos" ||
                (filtroEstado === "activos" && activo) ||
                (filtroEstado === "inactivos" && !activo);

            return coincideBusqueda && coincideCategoria && coincideEstado;
        });
    }, [productos, busqueda, filtroCategoria, filtroEstado]);

    const productosActivos = productos.filter(
        (producto) => producto.activo !== false
    ).length;

    const productosStockBajo = productos.filter(
        (producto) =>
            producto.activo !== false &&
            Number(producto.stock) <= 5
    ).length;

    const obtenerNombreCategoria = (categoriaId) => {
        const categoria = categorias.find(
            (item) => String(item.id) === String(categoriaId)
        );

        return categoria?.nombre || "Sin categoría";
    };

    const desactivarProducto = async (producto) => {
        const confirmado = window.confirm(
            `¿Deseas desactivar "${producto.nombre}"?`
        );

        if (!confirmado) return;

        setProcesandoId(producto.id);
        setError("");

        try {
            await productService.eliminar(producto.id);
            await cargarDatos();
        } catch (err) {
            setError(err.message || "No fue posible desactivar el producto.");
        } finally {
            setProcesandoId(null);
        }
    };

    return (
        <main className="admin-products">

            <div className="admin-products-heading">
                <div>
                    <span>ADMINISTRACIÓN / CATÁLOGO</span>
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

            <section className="admin-products-stats">
                <article className="admin-products-stat">
                    <span>Total de productos</span>
                    <strong>{productos.length}</strong>
                </article>

                <article className="admin-products-stat">
                    <span>Productos activos</span>
                    <strong>{productosActivos}</strong>
                </article>

                <article className="admin-products-stat">
                    <span>Stock bajo (≤ 5)</span>
                    <strong>{productosStockBajo}</strong>
                </article>
            </section>

            <section className="admin-products-controls">
                <input
                    type="search"
                    placeholder="Buscar producto..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />

                <select
                    value={filtroCategoria}
                    onChange={(e) => setFiltroCategoria(e.target.value)}
                >
                    <option value="todas">Todas las categorías</option>

                    {categorias.map((categoria) => (
                        <option key={categoria.id} value={String(categoria.id)}>
                            {categoria.nombre}
                        </option>
                    ))}
                </select>

                <select
                    value={filtroEstado}
                    onChange={(e) => setFiltroEstado(e.target.value)}
                >
                    <option value="todos">Todos los estados</option>
                    <option value="activos">Activos</option>
                    <option value="inactivos">Inactivos</option>
                </select>
            </section>

            <section className="admin-products-panel">

                <div className="admin-products-table-heading">
                    <div>
                        <h2>Productos registrados</h2>
                        <p>
                            {productosFiltrados.length} productos encontrados
                        </p>
                    </div>
                </div>

                {loading ? (
                    <div className="admin-products-message">
                        Cargando productos...
                    </div>
                ) : error ? (
                    <div className="admin-products-message admin-products-error">
                        <p>{error}</p>
                        <button type="button" onClick={cargarDatos}>
                            Reintentar
                        </button>
                    </div>
                ) : productosFiltrados.length === 0 ? (
                    <div className="admin-products-message">
                        No se encontraron productos.
                    </div>
                ) : (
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
                                {productosFiltrados.map((producto) => {
                                    const activo = producto.activo !== false;
                                    const stock = Number(producto.stock || 0);

                                    return (
                                        <tr key={producto.id}>
                                            <td>#{producto.id}</td>

                                            <td>
                                                <strong>{producto.nombre}</strong>
                                            </td>

                                            <td>
                                                {obtenerNombreCategoria(
                                                    producto.categoriaId
                                                )}
                                            </td>

                                            <td>
                                                $
                                                {Number(
                                                    producto.precio || 0
                                                ).toLocaleString("es-MX", {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                })}
                                            </td>

                                            <td>
                                                <span
                                                    className={
                                                        stock <= 5
                                                            ? "admin-product-low-stock"
                                                            : ""
                                                    }
                                                >
                                                    {stock}
                                                </span>
                                            </td>

                                            <td>
                                                <span
                                                    className={
                                                        activo
                                                            ? "admin-product-active"
                                                            : "admin-product-inactive"
                                                    }
                                                >
                                                    {activo
                                                        ? "Activo"
                                                        : "Inactivo"}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="admin-product-actions">
                                                    <Link
                                                        to={`/admin/productos/${producto.id}/editar`}
                                                        className="admin-product-edit"
                                                    >
                                                        Editar
                                                    </Link>

                                                    {activo && (
                                                        <button
                                                            type="button"
                                                            className="admin-product-disable"
                                                            disabled={
                                                                procesandoId ===
                                                                producto.id
                                                            }
                                                            onClick={() =>
                                                                desactivarProducto(
                                                                    producto
                                                                )
                                                            }
                                                        >
                                                            {procesandoId ===
                                                            producto.id
                                                                ? "Procesando..."
                                                                : "Desactivar"}
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </main>
    );
}

export default AdminProducts;

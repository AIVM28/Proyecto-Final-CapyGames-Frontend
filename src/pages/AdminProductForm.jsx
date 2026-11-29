
import { Link, useParams } from "react-router";

import products from "../data/products";
import categories from "../data/categorias";

import "../Styles/AdminProductForm.css";

function AdminProductForm() {

    const { id } = useParams();

    const editando = Boolean(id);

    const producto = editando
        ? products.find((item) => item.id === Number(id))
        : null;

    if (editando && !producto) {
        return (
            <main className="admin-product-form-page">
                <h1>Producto no encontrado</h1>

                <Link to="/admin/productos">
                    Volver a productos
                </Link>
            </main>
        );
    }

    return (
        <main className="admin-product-form-page">

            {/* ENCABEZADO */}
            <div className="admin-form-heading">

                <div>
                    <span>ADMINISTRACIÓN / PRODUCTOS</span>

                    <h1>
                        {editando
                            ? "Editar producto"
                            : "Nuevo producto"}
                    </h1>

                    <p>
                        {editando
                            ? "Modifica la información del videojuego."
                            : "Registra un nuevo videojuego en el catálogo."}
                    </p>
                </div>

                <Link
                    to="/admin/productos"
                    className="admin-form-back"
                >
                    ← VOLVER A PRODUCTOS
                </Link>

            </div>

            {/* FORMULARIO */}
            <form className="admin-product-form">

                <section className="admin-form-section">

                    <h2>Información del producto</h2>

                    <div className="admin-form-grid">

                        <div className="admin-form-field full-width">

                            <label htmlFor="nombre">
                                Nombre del producto
                            </label>

                            <input
                                type="text"
                                id="nombre"
                                name="nombre"
                                defaultValue={producto?.nombre || ""}
                                placeholder="Ej. Cyberpunk 2077"
                            />

                        </div>

                        <div className="admin-form-field full-width">

                            <label htmlFor="descripcion">
                                Descripción
                            </label>

                            <textarea
                                id="descripcion"
                                name="descripcion"
                                rows="4"
                                defaultValue={producto?.descripcion || ""}
                                placeholder="Describe el videojuego..."
                            />

                        </div>

                        <div className="admin-form-field">

                            <label htmlFor="precio">
                                Precio
                            </label>

                            <input
                                type="number"
                                id="precio"
                                name="precio"
                                min="0"
                                step="0.01"
                                defaultValue={producto?.precio ?? ""}
                                placeholder="0.00"
                            />

                        </div>

                        <div className="admin-form-field">

                            <label htmlFor="stock">
                                Stock disponible
                            </label>

                            <input
                                type="number"
                                id="stock"
                                name="stock"
                                min="0"
                                step="1"
                                defaultValue={producto?.stock ?? ""}
                                placeholder="0"
                            />

                        </div>

                        <div className="admin-form-field full-width">

                            <label htmlFor="categoriaId">
                                Categoría
                            </label>

                            <select
                                id="categoriaId"
                                name="categoriaId"
                                defaultValue={producto?.categoriaId || ""}
                            >

                                <option value="" disabled>
                                    Selecciona una categoría
                                </option>

                                {categories.map((category) => (
                                    <option
                                        value={category.id}
                                        key={category.id}
                                    >
                                        {category.nombre}
                                    </option>
                                ))}

                            </select>

                        </div>

                        <div className="admin-form-field full-width">

                            <label htmlFor="imagenUrl">
                                URL de la imagen
                            </label>

                            <input
                                type="url"
                                id="imagenUrl"
                                name="imagenUrl"
                                defaultValue={producto?.imagenUrl || ""}
                                placeholder="https://ejemplo.com/imagen.jpg"
                            />

                        </div>

                    </div>

                </section>

                {/* ESTADO */}
                <section className="admin-form-section">

                    <h2>Estado del producto</h2>

                    <div className="admin-product-active-field">

                        <input
                            type="checkbox"
                            id="activo"
                            name="activo"
                            defaultChecked={producto ? producto.activo : true}
                        />

                        <label htmlFor="activo">
                            Producto activo
                        </label>

                    </div>

                    <p>
                        Los productos inactivos no se mostrarán
                        en el catálogo público.
                    </p>

                </section>

                {/* ACCIONES */}
                <div className="admin-form-actions">

                    <Link
                        to="/admin/productos"
                        className="admin-form-cancel"
                    >
                        CANCELAR
                    </Link>

                    <button type="button" className="admin-form-save">
                        {editando
                            ? "GUARDAR CAMBIOS"
                            : "CREAR PRODUCTO"}
                    </button>

                </div>

            </form>

        </main>
    );
}

export default AdminProductForm;

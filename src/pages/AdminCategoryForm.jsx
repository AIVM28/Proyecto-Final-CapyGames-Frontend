
import { Link, useParams } from "react-router";

import categories from "../data/categorias";

import "../Styles/AdminCategoryForm.css";

function AdminCategoryForm() {

    const { id } = useParams();

    const editando = Boolean(id);

    const categoria = editando
        ? categories.find((item) => item.id === Number(id))
        : null;

    if (editando && !categoria) {
        return (
            <main className="admin-category-form-page">
                <h1>Categoría no encontrada</h1>

                <Link to="/admin/categorias">
                    Volver a categorías
                </Link>
            </main>
        );
    }

    return (
        <main className="admin-category-form-page">

            {/* ENCABEZADO */}
            <div className="admin-category-form-heading">

                <div>
                    <span>ADMINISTRACIÓN / CATEGORÍAS</span>

                    <h1>
                        {editando
                            ? "Editar categoría"
                            : "Nueva categoría"}
                    </h1>

                    <p>
                        {editando
                            ? "Modifica la información de la categoría."
                            : "Registra un nuevo género de videojuegos."}
                    </p>
                </div>

                <Link
                    to="/admin/categorias"
                    className="admin-category-form-back"
                >
                    ← VOLVER A CATEGORÍAS
                </Link>

            </div>

            {/* FORMULARIO */}
            <form className="admin-category-form">

                <section className="admin-category-form-section">

                    <h2>Información de la categoría</h2>

                    <div className="admin-category-form-grid">

                        <div className="admin-category-field full-width">

                            <label htmlFor="nombre">
                                Nombre de la categoría
                            </label>

                            <input
                                type="text"
                                id="nombre"
                                name="nombre"
                                defaultValue={categoria?.nombre || ""}
                                placeholder="Ej. Acción, Aventura, RPG..."
                            />

                        </div>

                        <div className="admin-category-field full-width">

                            <label htmlFor="descripcion">
                                Descripción
                            </label>

                            <textarea
                                id="descripcion"
                                name="descripcion"
                                rows="5"
                                defaultValue={categoria?.descripcion || ""}
                                placeholder="Describe el género de videojuegos..."
                            />

                        </div>

                    </div>

                </section>

                {/* ESTADO */}
                <section className="admin-category-form-section">

                    <h2>Estado de la categoría</h2>

                    <div className="admin-category-active-field">

                        <input
                            type="checkbox"
                            id="activa"
                            name="activa"
                            defaultChecked={
                                categoria ? categoria.activa !== false : true
                            }
                        />

                        <label htmlFor="activa">
                            Categoría activa
                        </label>

                    </div>

                    <p>
                        Las categorías inactivas no estarán disponibles
                        para el catálogo público.
                    </p>

                </section>

                {/* ACCIONES */}
                <div className="admin-category-form-actions">

                    <Link
                        to="/admin/categorias"
                        className="admin-category-cancel"
                    >
                        CANCELAR
                    </Link>

                    <button
                        type="button"
                        className="admin-category-save"
                    >
                        {editando
                            ? "GUARDAR CAMBIOS"
                            : "CREAR CATEGORÍA"}
                    </button>

                </div>

            </form>

        </main>
    );
}

export default AdminCategoryForm;

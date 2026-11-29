
import categories from "../data/categorias";

import "../Styles/AdminCategories.css";

import { Link } from "react-router";

function AdminCategories() {

    return (
        <main className="admin-categories">

            {/* ENCABEZADO */}
            <div className="admin-categories-heading">

                <div>
                    <span>ADMINISTRACIÓN / CATÁLOGO</span>

                    <h1>Gestión de categorías</h1>

                    <p>
                        Administra los géneros de videojuegos de CapyGames.
                    </p>
                </div>

                <Link
                    to="/admin/categorias/nueva"
                    className="admin-add-category"
                >
                    + NUEVA CATEGORÍA
                </Link>

            </div>

            {/* CONTROLES */}
            <section className="admin-categories-controls">

                <input
                    type="text"
                    placeholder="Buscar categoría..."
                />

                <select defaultValue="todas">
                    <option value="todas">Todos los estados</option>
                    <option value="activas">Activas</option>
                    <option value="inactivas">Inactivas</option>
                </select>

            </section>

            {/* TABLA */}
            <section className="admin-categories-panel">

                <div className="admin-categories-table-heading">

                    <div>
                        <h2>Categorías registradas</h2>

                        <p>
                            {categories.length} categorías en el catálogo
                        </p>
                    </div>

                </div>

                <div className="admin-categories-table-container">

                    <table className="admin-categories-table">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Descripción</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>

                            {categories.map((category) => {

                                const activa = category.activa !== false;

                                return (
                                    <tr key={category.id}>

                                        <td>#{category.id}</td>

                                        <td>
                                            <strong>{category.nombre}</strong>
                                        </td>

                                        <td>{category.descripcion}</td>

                                        <td>
                                            <span className={
                                                activa
                                                    ? "admin-category-active"
                                                    : "admin-category-inactive"
                                            }>
                                                {activa ? "Activa" : "Inactiva"}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="admin-category-actions">

                                                <Link
                                                    to={`/admin/categorias/${category.id}/editar`}
                                                    className="admin-category-edit"
                                                >
                                                    Editar
                                                </Link>

                                                <button
                                                    type="button"
                                                    className="admin-category-disable"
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

export default AdminCategories;


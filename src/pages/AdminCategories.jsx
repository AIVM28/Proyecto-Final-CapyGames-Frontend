import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import categoryService from "../services/categoryService";
import "../Styles/AdminCategories.css";

function AdminCategories() {
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("todas");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Carga las categorías desde la API
    const loadCategories = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await categoryService.obtenerTodas();

            const data = Array.isArray(response)
                ? response
                : response?.data || response?.categorias || response?.items || [];

            setCategories(data);
        } catch (err) {
            setError(err.message || "No se pudieron cargar las categorías.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    // Busca por nombre o descripción
    const filteredCategories = categories.filter((category) => {
        const name = (category.nombre || "").toLowerCase();
        const description = (category.descripcion || "").toLowerCase();
        const searchText = search.toLowerCase();

        const isActive = category.activa !== false && category.activo !== false;

        const matchesSearch =
            name.includes(searchText) || description.includes(searchText);

        const matchesStatus =
            statusFilter === "todas" ||
            (statusFilter === "activas" && isActive) ||
            (statusFilter === "inactivas" && !isActive);

        return matchesSearch && matchesStatus;
    });

    const activeCount = categories.filter(
        (category) => category.activa !== false && category.activo !== false
    ).length;

    const inactiveCount = categories.length - activeCount;

    // Desactiva una categoría seleccionada
    const handleDeactivate = async (category) => {
        const confirmed = window.confirm(
            `¿Deseas desactivar la categoría "${category.nombre}"?`
        );

        if (!confirmed) return;

        try {
            await categoryService.eliminar(category.id);
            await loadCategories();
        } catch (err) {
            alert(err.message || "No se pudo desactivar la categoría.");
        }
    };

    return (
        <section className="admin-categories">
            <div className="admin-categories-header">
                <div>
                    <h1>Categorías</h1>
                    <p>Administra las categorías de tus productos.</p>
                </div>

                <Link to="/admin/categorias/nueva" className="admin-category-create">
                    + Nueva categoría
                </Link>
            </div>

            <div className="admin-categories-stats">
                <div className="admin-category-stat">
                    <span>Total de categorías</span>
                    <strong>{categories.length}</strong>
                </div>

                <div className="admin-category-stat">
                    <span>Categorías activas</span>
                    <strong>{activeCount}</strong>
                </div>

                <div className="admin-category-stat">
                    <span>Categorías inactivas</span>
                    <strong>{inactiveCount}</strong>
                </div>
            </div>

            <div className="admin-categories-filters">
                <input
                    type="search"
                    placeholder="Buscar categoría..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

                <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                >
                    <option value="todas">Todos los estados</option>
                    <option value="activas">Activas</option>
                    <option value="inactivas">Inactivas</option>
                </select>
            </div>

            {loading && (
                <div className="admin-categories-message">
                    Cargando categorías...
                </div>
            )}

            {error && !loading && (
                <div className="admin-categories-error">
                    <p>{error}</p>
                    <button onClick={loadCategories}>Reintentar</button>
                </div>
            )}

            {!loading && !error && filteredCategories.length === 0 && (
                <div className="admin-categories-message">
                    No se encontraron categorías.
                </div>
            )}

            {!loading && !error && filteredCategories.length > 0 && (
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
                            {filteredCategories.map((category) => {
                                const isActive =
                                    category.activa !== false &&
                                    category.activo !== false;

                                return (
                                    <tr key={category.id}>
                                        <td>{category.id}</td>
                                        <td>{category.nombre}</td>
                                        <td>
                                            {category.descripcion || "Sin descripción"}
                                        </td>
                                        <td>
                                            <span
                                                className={`admin-category-status ${
                                                    isActive ? "active" : "inactive"
                                                }`}
                                            >
                                                {isActive ? "Activa" : "Inactiva"}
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

                                                {isActive && (
                                                    <button
                                                        className="admin-category-disable"
                                                        onClick={() =>
                                                            handleDeactivate(category)
                                                        }
                                                    >
                                                        Desactivar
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
    );
}

export default AdminCategories;

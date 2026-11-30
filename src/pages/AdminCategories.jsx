
import { useEffect, useState } from "react";
import { Link } from "react-router";
import categoryService from "../services/categoryService";
import "../Styles/AdminCategories.css";

function AdminCategories() {
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("todas");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [processingId, setProcessingId] = useState(null);
    const loadCategories = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await categoryService.obtenerTodasAdmin();

            const data = Array.isArray(response)
                ? response
                : response?.data ??
                  response?.categorias ??
                  response?.items ??
                  [];

            setCategories(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message || "No se pudieron cargar las categorías.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
    // Carga las categorías al entrar al panel.
    // eslint-disable-next-line react-hooks/set-state-in-effect
        loadCategories();
    }, []);

    const isActive = (category) =>
        category.activa !== false && category.activo !== false;

    const filteredCategories = categories.filter((category) => {
        const name = (category.nombre || "").toLowerCase();
        const description = (category.descripcion || "").toLowerCase();
        const searchText = search.toLowerCase();

        const matchesSearch =
            name.includes(searchText) ||
            description.includes(searchText);

        const matchesStatus =
            statusFilter === "todas" ||
            (statusFilter === "activas" && isActive(category)) ||
            (statusFilter === "inactivas" && !isActive(category));

        return matchesSearch && matchesStatus;
    });

    const activeCount = categories.filter(isActive).length;
    const inactiveCount = categories.length - activeCount;

    const handleDeactivate = async (category) => {
        const confirmed = window.confirm(
            `¿Deseas desactivar la categoría "${category.nombre}"?`
        );

        if (!confirmed) return;

        try {
            setProcessingId(category.id);

            await categoryService.desactivar(category.id);
            await loadCategories();
        } catch (err) {
            window.alert(
                err.message || "No se pudo desactivar la categoría."
            );
        } finally {
            setProcessingId(null);
        }
    };

    const handleReactivate = async (category) => {
        const confirmed = window.confirm(
            `¿Deseas reactivar la categoría "${category.nombre}"?`
        );

        if (!confirmed) return;

        try {
            setProcessingId(category.id);

            await categoryService.reactivar(category);
            await loadCategories();
        } catch (err) {
            window.alert(
                err.message || "No se pudo reactivar la categoría."
            );
        } finally {
            setProcessingId(null);
        }
    };

    return (
        <section className="admin-categories">
            <header className="admin-categories-header">
                <div className="admin-categories-title">
                    <span className="admin-categories-eyebrow">
                        ADMINISTRACIÓN
                    </span>

                    <h1>Categorías</h1>

                    <p>
                        Organiza y administra las categorías de tu catálogo.
                    </p>
                </div>

                <Link
                    to="/admin/categorias/nueva"
                    className="admin-category-create"
                >
                    <span>＋</span>
                    Nueva categoría
                </Link>
            </header>

            <div className="admin-categories-stats">
                <article className="admin-category-stat">
                    <div className="admin-category-stat-icon purple">
                        <span>▦</span>
                    </div>

                    <div>
                        <span>Total de categorías</span>
                        <strong>{categories.length}</strong>
                    </div>
                </article>

                <article className="admin-category-stat">
                    <div className="admin-category-stat-icon green">
                        <span>✓</span>
                    </div>

                    <div>
                        <span>Categorías activas</span>
                        <strong>{activeCount}</strong>
                    </div>
                </article>

                <article className="admin-category-stat">
                    <div className="admin-category-stat-icon red">
                        <span>×</span>
                    </div>

                    <div>
                        <span>Categorías inactivas</span>
                        <strong>{inactiveCount}</strong>
                    </div>
                </article>
            </div>

            <section className="admin-categories-panel">
                <div className="admin-categories-panel-header">
                    <div>
                        <h2>Listado de categorías</h2>
                        <p>
                            {filteredCategories.length} categorías encontradas
                        </p>
                    </div>

                    <button
                        className="admin-categories-refresh"
                        onClick={loadCategories}
                        disabled={loading}
                    >
                        ↻ Actualizar
                    </button>
                </div>

                <div className="admin-categories-filters">
                    <div className="admin-category-search">
                        <span>⌕</span>

                        <input
                            type="search"
                            placeholder="Buscar por nombre o descripción..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>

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
                        <div className="admin-category-loader" />
                        <p>Cargando categorías...</p>
                    </div>
                )}

                {error && !loading && (
                    <div className="admin-categories-error">
                        <strong>No se pudieron cargar las categorías</strong>
                        <p>{error}</p>

                        <button onClick={loadCategories}>
                            Reintentar
                        </button>
                    </div>
                )}

                {!loading && !error && filteredCategories.length === 0 && (
                    <div className="admin-categories-empty">
                        <div className="admin-categories-empty-icon">▦</div>

                        <h3>No se encontraron categorías</h3>

                        <p>
                            {search || statusFilter !== "todas"
                                ? "Prueba cambiando los filtros de búsqueda."
                                : "Aún no hay categorías registradas."}
                        </p>

                        {!search && statusFilter === "todas" && (
                            <Link
                                to="/admin/categorias/nueva"
                                className="admin-category-create"
                            >
                                ＋ Crear primera categoría
                            </Link>
                        )}
                    </div>
                )}

                {!loading && !error && filteredCategories.length > 0 && (
                    <div className="admin-categories-table-container">
                        <table className="admin-categories-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Categoría</th>
                                    <th>Descripción</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredCategories.map((category) => {
                                    const active = isActive(category);

                                    return (
                                        <tr key={category.id}>
                                            <td>
                                                <span className="admin-category-id">
                                                    #{category.id}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="admin-category-name">
                                                    <div className="admin-category-avatar">
                                                        {category.nombre
                                                            ?.charAt(0)
                                                            ?.toUpperCase() || "C"}
                                                    </div>

                                                    <strong>
                                                        {category.nombre || "Sin nombre"}
                                                    </strong>
                                                </div>
                                            </td>

                                            <td className="admin-category-description">
                                                {category.descripcion ||
                                                    "Sin descripción"}
                                            </td>

                                            <td>
                                                <span
                                                    className={`admin-category-status ${
                                                        active
                                                            ? "active"
                                                            : "inactive"
                                                    }`}
                                                >
                                                    <span className="admin-category-status-dot" />
                                                    {active
                                                        ? "Activa"
                                                        : "Inactiva"}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="admin-category-actions">
                                                    <Link
                                                        to={`/admin/categorias/${category.id}/editar`}
                                                        className="admin-category-edit"
                                                    >
                                                        ✎ Editar
                                                    </Link>

                                                        {active ? (
                                                        <button
                                                            className="admin-category-disable"
                                                            onClick={() => handleDeactivate(category)}
                                                            disabled={processingId === category.id}
                                                        >
                                                            {processingId === category.id
                                                                ? "Procesando..."
                                                                : "Desactivar"}
                                                        </button>
                                                    ) : (
                                                        <button
                                                            className="admin-category-enable"
                                                            onClick={() => handleReactivate(category)}
                                                            disabled={processingId === category.id}
                                                        >
                                                            {processingId === category.id
                                                                ? "Procesando..."
                                                                : "Reactivar"}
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
        </section>
    );
}

export default AdminCategories;

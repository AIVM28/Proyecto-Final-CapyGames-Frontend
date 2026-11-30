import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import categoryService from "../services/categoryService";
import "../Styles/AdminCategoryForm.css";

function AdminCategoryForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
    });

    const [loading, setLoading] = useState(isEditing);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Recupera los datos al editar
    useEffect(() => {
        if (!isEditing) return;

        const loadCategory = async () => {
            try {
                setLoading(true);

                const category = await categoryService.obtenerPorId(id);

                if (!category) {
                    throw new Error(
                        "No se encontró la categoría o está inactiva."
                    );
                }
                setForm({
                    nombre: category.nombre || "",
                    descripcion: category.descripcion || "",
                });
            } catch (err) {
                setError(err.message || "No se pudo cargar la categoría.");
            } finally {
                setLoading(false);
            }
        };

        loadCategory();
    }, [id, isEditing]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Valida antes de enviar
    const validate = () => {
        if (!form.nombre.trim()) {
            return "El nombre de la categoría es obligatorio.";
        }

        if (form.nombre.trim().length < 2) {
            return "El nombre debe tener al menos 2 caracteres.";
        }

        if (form.descripcion.trim().length > 250) {
            return "La descripción no puede superar los 250 caracteres.";
        }

        return "";
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationError = validate();

        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setSaving(true);
            setError("");

            const payload = {
                nombre: form.nombre.trim(),
                descripcion: form.descripcion.trim(),
            };

            if (isEditing) {
                await categoryService.actualizar(id, payload);
            } else {
                await categoryService.crear(payload);
            }

            navigate("/admin/categorias");
        } catch (err) {
            setError(err.message || "No se pudo guardar la categoría.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="admin-category-form-container">
                <p>Cargando categoría...</p>
            </div>
        );
    }

    return (
        <section className="admin-category-form-container">
            <div className="admin-category-form-header">
                <div>
                    <h1>{isEditing ? "Editar categoría" : "Nueva categoría"}</h1>
                    <p>
                        {isEditing
                            ? "Actualiza la información de la categoría."
                            : "Completa la información para crear una categoría."}
                    </p>
                </div>
            </div>

            <form
                className="admin-category-form"
                onSubmit={handleSubmit}
                noValidate
            >
                {error && (
                    <div className="admin-category-form-error">
                        {error}
                    </div>
                )}

                <div className="admin-category-form-field">
                    <label htmlFor="nombre">Nombre *</label>
                    <input
                        id="nombre"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        placeholder="Ej. Consolas"
                        maxLength={100}
                    />
                </div>

                <div className="admin-category-form-field">
                    <label htmlFor="descripcion">Descripción</label>
                    <textarea
                        id="descripcion"
                        name="descripcion"
                        value={form.descripcion}
                        onChange={handleChange}
                        placeholder="Describe brevemente esta categoría..."
                        rows={4}
                        maxLength={250}
                    />
                    <small>{form.descripcion.length}/250 caracteres</small>
                </div>

                <div className="admin-category-form-actions">
                    <Link
                        to="/admin/categorias"
                        className="admin-category-form-cancel"
                    >
                        Cancelar
                    </Link>

                    <button
                        type="submit"
                        disabled={saving}
                        className="admin-category-form-submit"
                    >
                        {saving
                            ? "Guardando..."
                            : isEditing
                                ? "Guardar cambios"
                                : "Crear categoría"}
                    </button>
                </div>
            </form>
        </section>
    );
}

export default AdminCategoryForm;

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import productService from "../services/productService";
import categoryService from "../services/categoryService";

import "../Styles/AdminProductForm.css";

const formularioInicial = {
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    categoriaId: "",
    imagenUrl: "",
    activo: true,
};

function AdminProductForm() {
    const { id } = useParams();
    const navigate = useNavigate();

    const editando = Boolean(id);

    const [formulario, setFormulario] = useState(formularioInicial);
    const [categorias, setCategorias] = useState([]);
    const [loading, setLoading] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");
    const [erroresValidacion, setErroresValidacion] = useState({});

    const extraerLista = (respuesta) => {
        if (Array.isArray(respuesta)) return respuesta;
        if (Array.isArray(respuesta?.data)) return respuesta.data;
        if (Array.isArray(respuesta?.categorias)) return respuesta.categorias;
        if (Array.isArray(respuesta?.items)) return respuesta.items;
        return [];
    };

    useEffect(() => {
        const cargarFormulario = async () => {
            setLoading(true);
            setError("");

            try {
                const respuestaCategorias =
                    await categoryService.obtenerTodas();

                setCategorias(extraerLista(respuestaCategorias));

                if (editando) {
                    const respuestaProducto =
                        await productService.obtenerPorId(id);

                    const producto =
                        respuestaProducto?.data ||
                        respuestaProducto?.producto ||
                        respuestaProducto;

                    setFormulario({
                        nombre: producto.nombre ?? "",
                        descripcion: producto.descripcion ?? "",
                        precio: producto.precio ?? "",
                        stock: producto.stock ?? "",
                        categoriaId: producto.categoriaId ?? "",
                        imagenUrl: producto.imagenUrl ?? "",
                        activo: producto.activo !== false,
                    });
                }
            } catch (err) {
                setError(
                    err.message ||
                    "No fue posible cargar la información del formulario."
                );
            } finally {
                setLoading(false);
            }
        };

        cargarFormulario();
    }, [id, editando]);

    const manejarCambio = (e) => {
        const { name, value, type, checked } = e.target;

        setFormulario((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));

        setErroresValidacion((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const validarFormulario = () => {
        const errores = {};

        if (!formulario.nombre.trim()) {
            errores.nombre = "El nombre es obligatorio.";
        } else if (formulario.nombre.trim().length < 2) {
            errores.nombre = "El nombre debe tener al menos 2 caracteres.";
        }

        if (!formulario.descripcion.trim()) {
            errores.descripcion = "La descripción es obligatoria.";
        }

        if (formulario.precio === "") {
            errores.precio = "El precio es obligatorio.";
        } else if (
            !Number.isFinite(Number(formulario.precio)) ||
            Number(formulario.precio) < 0
        ) {
            errores.precio = "El precio debe ser un número válido mayor o igual a 0.";
        }

        if (formulario.stock === "") {
            errores.stock = "El stock es obligatorio.";
        } else if (
            !Number.isInteger(Number(formulario.stock)) ||
            Number(formulario.stock) < 0
        ) {
            errores.stock = "El stock debe ser un entero mayor o igual a 0.";
        }

        if (!formulario.categoriaId) {
            errores.categoriaId = "Selecciona una categoría.";
        }

        if (formulario.imagenUrl.trim()) {
            try {
                const url = new URL(formulario.imagenUrl);

                if (!["http:", "https:"].includes(url.protocol)) {
                    errores.imagenUrl = "La URL debe usar HTTP o HTTPS.";
                }
            } catch {
                errores.imagenUrl = "Introduce una URL válida.";
            }
        }

        setErroresValidacion(errores);

        return Object.keys(errores).length === 0;
    };

    const manejarSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!validarFormulario()) return;

        const datos = {
            nombre: formulario.nombre.trim(),
            descripcion: formulario.descripcion.trim(),
            precio: Number(formulario.precio),
            stock: Number(formulario.stock),
            categoriaId: Number(formulario.categoriaId),
            imagenUrl: formulario.imagenUrl.trim(),
            activo: formulario.activo,
        };

        setGuardando(true);

        try {
            if (editando) {
                await productService.actualizar(id, datos);
            } else {
                await productService.crear(datos);
            }

            navigate("/admin/productos");
        } catch (err) {
            setError(
                err.message ||
                "No fue posible guardar el producto. Verifica los datos."
            );
        } finally {
            setGuardando(false);
        }
    };

    if (loading) {
        return (
            <main className="admin-product-form-page">
                <p>Cargando información del formulario...</p>
            </main>
        );
    }

    return (
        <main className="admin-product-form-page">

            <div className="admin-form-heading">
                <div>
                    <span>ADMINISTRACIÓN / PRODUCTOS</span>

                    <h1>{editando ? "Editar producto" : "Nuevo producto"}</h1>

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

            {error && (
                <div className="admin-form-error" role="alert">
                    {error}
                </div>
            )}

            <form
                className="admin-product-form"
                onSubmit={manejarSubmit}
                noValidate
            >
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
                                value={formulario.nombre}
                                onChange={manejarCambio}
                                placeholder="Ej. Cyberpunk 2077"
                                maxLength={150}
                            />

                            {erroresValidacion.nombre && (
                                <span className="admin-field-error">
                                    {erroresValidacion.nombre}
                                </span>
                            )}
                        </div>

                        <div className="admin-form-field full-width">
                            <label htmlFor="descripcion">
                                Descripción
                            </label>

                            <textarea
                                id="descripcion"
                                name="descripcion"
                                rows="4"
                                value={formulario.descripcion}
                                onChange={manejarCambio}
                                placeholder="Describe el videojuego..."
                                maxLength={2000}
                            />

                            {erroresValidacion.descripcion && (
                                <span className="admin-field-error">
                                    {erroresValidacion.descripcion}
                                </span>
                            )}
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
                                value={formulario.precio}
                                onChange={manejarCambio}
                                placeholder="0.00"
                            />

                            {erroresValidacion.precio && (
                                <span className="admin-field-error">
                                    {erroresValidacion.precio}
                                </span>
                            )}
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
                                value={formulario.stock}
                                onChange={manejarCambio}
                                placeholder="0"
                            />

                            {erroresValidacion.stock && (
                                <span className="admin-field-error">
                                    {erroresValidacion.stock}
                                </span>
                            )}
                        </div>

                        <div className="admin-form-field full-width">
                            <label htmlFor="categoriaId">
                                Categoría
                            </label>

                            <select
                                id="categoriaId"
                                name="categoriaId"
                                value={formulario.categoriaId}
                                onChange={manejarCambio}
                            >
                                <option value="">
                                    Selecciona una categoría
                                </option>

                                {categorias
                                    .filter((categoria) => categoria.activa !== false)
                                    .map((categoria) => (
                                        <option
                                            value={categoria.id}
                                            key={categoria.id}
                                        >
                                            {categoria.nombre}
                                        </option>
                                    ))}
                            </select>

                            {erroresValidacion.categoriaId && (
                                <span className="admin-field-error">
                                    {erroresValidacion.categoriaId}
                                </span>
                            )}
                        </div>

                        <div className="admin-form-field full-width">
                            <label htmlFor="imagenUrl">
                                URL de la imagen
                            </label>

                            <input
                                type="url"
                                id="imagenUrl"
                                name="imagenUrl"
                                value={formulario.imagenUrl}
                                onChange={manejarCambio}
                                placeholder="https://ejemplo.com/imagen.jpg"
                            />

                            {erroresValidacion.imagenUrl && (
                                <span className="admin-field-error">
                                    {erroresValidacion.imagenUrl}
                                </span>
                            )}
                        </div>
                    </div>
                </section>

                <section className="admin-form-section">
                    <h2>Estado del producto</h2>

                    <div className="admin-product-active-field">
                        <input
                            type="checkbox"
                            id="activo"
                            name="activo"
                            checked={formulario.activo}
                            onChange={manejarCambio}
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

                <div className="admin-form-actions">
                    <Link
                        to="/admin/productos"
                        className="admin-form-cancel"
                    >
                        CANCELAR
                    </Link>

                    <button
                        type="submit"
                        className="admin-form-save"
                        disabled={guardando}
                    >
                        {guardando
                            ? "GUARDANDO..."
                            : editando
                                ? "GUARDAR CAMBIOS"
                                : "CREAR PRODUCTO"}
                    </button>
                </div>
            </form>
        </main>
    );
}

export default AdminProductForm;

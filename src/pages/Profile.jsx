
import { useEffect, useState } from "react";
import { Link } from "react-router";

import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import authService from "../services/authService";

import "../Styles/Profile.css";

function obtenerDatosUsuario(usuario) {
    return {
        nombre: usuario?.nombre ?? usuario?.Nombre ?? "",
        apellidos: usuario?.apellidos ?? usuario?.Apellidos ?? "",
        email: usuario?.email ?? usuario?.Email ?? "",
        telefono: usuario?.telefono ?? usuario?.Telefono ?? "",
        rol: usuario?.rol ?? usuario?.Rol ?? "Cliente"
    };
}

function Profile() {

    const {
        user,
        updateUser,
        loadingSession,
        isAuthenticated,
        isAdmin
    } = useAuth();

    const { showToast } = useToast();

    const [formulario, setFormulario] = useState({
        nombre: "",
        apellidos: "",
        email: "",
        telefono: ""
    });

    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    // Cargar los datos que proporciona AuthContext.
    useEffect(() => {
        if (user) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormulario(obtenerDatosUsuario(user));
        }
    }, [user]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormulario((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));

    };

    const validarFormulario = () => {

        const nuevosErrores = {};

        if (!formulario.nombre.trim()) {
            nuevosErrores.nombre = "El nombre es obligatorio.";
        }

        if (!formulario.apellidos.trim()) {
            nuevosErrores.apellidos = "Los apellidos son obligatorios.";
        }

        if (!formulario.email.trim()) {
            nuevosErrores.email = "El correo es obligatorio.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formulario.email.trim())
        ) {
            nuevosErrores.email = "Ingresa un correo válido.";
        }

        const digitosTelefono = formulario.telefono.replace(/\D/g, "");

        if (!formulario.telefono.trim()) {
            nuevosErrores.telefono = "El teléfono es obligatorio.";
        } else if (
            digitosTelefono.length < 10 ||
            digitosTelefono.length > 15
        ) {
            nuevosErrores.telefono = "Ingresa un teléfono válido.";
        }

        setErrors(nuevosErrores);

        return Object.keys(nuevosErrores).length === 0;

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validarFormulario()) {
            showToast("Revisa los campos del formulario.", "warning");
            return;
        }

        const datosActualizados = {
            Nombre: formulario.nombre.trim(),
            Apellidos: formulario.apellidos.trim(),
            Email: formulario.email.trim(),
            Telefono: formulario.telefono.trim()
        };

        try {

            setSaving(true);

            // PUT /api/Auth/perfil
            const respuesta = await authService.actualizarPerfil(
                datosActualizados
            );

            // Actualizar el usuario global y su almacenamiento local.
            updateUser(respuesta);

            setFormulario(obtenerDatosUsuario(respuesta));
            setErrors({});

            showToast(
                "Tu perfil se actualizó correctamente.",
                "success"
            );

        } catch (error) {

            if (error.status === 409) {
                showToast(
                    error.message || "Ese correo electrónico ya está registrado.",
                    "error"
                );
            } else if (error.status === 400) {
                showToast(
                    error.message || "Verifica los datos ingresados.",
                    "warning"
                );
            } else if (error.status === 401 || error.status === 403) {
                showToast(
                    "Tu sesión expiró. Inicia sesión nuevamente.",
                    "error"
                );
            } else {
                showToast(
                    error.message || "No se pudo actualizar el perfil.",
                    "error"
                );
            }

        } finally {

            setSaving(false);

        }

    };

    const handleCancel = () => {

        setFormulario(obtenerDatosUsuario(user));
        setErrors({});

    };

    if (loadingSession) {
        return (
            <main className="profile-page">
                <p>Consultando información de tu cuenta...</p>
            </main>
        );
    }

    if (!isAuthenticated || !user) {
        return (
            <main className="profile-page">
                <div className="profile-heading">
                    <span>MI CUENTA</span>
                    <h1>Mi <strong>perfil</strong></h1>
                    <p>Debes iniciar sesión para consultar tu perfil.</p>
                </div>
            </main>
        );
    }

    const usuario = obtenerDatosUsuario(user);

    return (
        <main className="profile-page">

            {/* ENCABEZADO */}
            <div className="profile-heading">

                <span>MI CUENTA</span>

                <h1>
                    Mi <strong>perfil</strong>
                </h1>

                <p>
                    Consulta y administra tu información personal.
                </p>

            </div>

            <div className="profile-layout">

                {/* INFORMACIÓN DE CUENTA */}
                <aside className="profile-sidebar">

                    <div className="profile-avatar">
                        {usuario.nombre.charAt(0).toUpperCase()}
                    </div>

                    <h2>
                        {usuario.nombre} {usuario.apellidos}
                    </h2>

                    <span className="profile-role">
                        {usuario.rol}
                    </span>

                    <p>{usuario.email}</p>

                    {!isAdmin && (
                        <div className="profile-links">

                            <Link to="/direcciones">
                                Mis direcciones
                            </Link>

                            <Link to="/pedidos">
                                Mis pedidos
                            </Link>

                        </div>
                    )}

                </aside>

                {/* FORMULARIO */}
                <section className="profile-form-container">

                    <h2>Información personal</h2>

                    <p className="profile-description">
                        Mantén tus datos actualizados.
                    </p>

                    <form
                        className="profile-form"
                        onSubmit={handleSubmit}
                        noValidate
                    >

                        <div className="profile-fields">

                            <div className="profile-field">

                                <label htmlFor="nombre">
                                    Nombre
                                </label>

                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre"
                                    value={formulario.nombre}
                                    onChange={handleChange}
                                    autoComplete="given-name"
                                    maxLength={100}
                                    aria-invalid={!!errors.nombre}
                                />

                                {errors.nombre && (
                                    <span className="profile-error">
                                        {errors.nombre}
                                    </span>
                                )}

                            </div>

                            <div className="profile-field">

                                <label htmlFor="apellidos">
                                    Apellidos
                                </label>

                                <input
                                    type="text"
                                    id="apellidos"
                                    name="apellidos"
                                    value={formulario.apellidos}
                                    onChange={handleChange}
                                    autoComplete="family-name"
                                    maxLength={100}
                                    aria-invalid={!!errors.apellidos}
                                />

                                {errors.apellidos && (
                                    <span className="profile-error">
                                        {errors.apellidos}
                                    </span>
                                )}

                            </div>

                            <div className="profile-field full-width">

                                <label htmlFor="email">
                                    Correo electrónico
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formulario.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    maxLength={150}
                                    aria-invalid={!!errors.email}
                                />

                                {errors.email && (
                                    <span className="profile-error">
                                        {errors.email}
                                    </span>
                                )}

                            </div>

                            <div className="profile-field full-width">

                                <label htmlFor="telefono">
                                    Teléfono
                                </label>

                                <input
                                    type="tel"
                                    id="telefono"
                                    name="telefono"
                                    value={formulario.telefono}
                                    onChange={handleChange}
                                    autoComplete="tel"
                                    maxLength={20}
                                    aria-invalid={!!errors.telefono}
                                />

                                {errors.telefono && (
                                    <span className="profile-error">
                                        {errors.telefono}
                                    </span>
                                )}

                            </div>

                        </div>

                        <div className="profile-form-actions">

                            <button
                                type="submit"
                                className="profile-save-button"
                                disabled={saving}
                            >
                                {saving
                                    ? "GUARDANDO..."
                                    : "GUARDAR CAMBIOS"}
                            </button>

                            <button
                                type="button"
                                className="profile-cancel-button"
                                onClick={handleCancel}
                                disabled={saving}
                            >
                                CANCELAR
                            </button>

                        </div>

                    </form>

                </section>

            </div>

        </main>
    );
}

export default Profile;

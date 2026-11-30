
import { Link } from "react-router-dom";
import "../Styles/Profile.css";

function Profile() {

    // Datos provisionales para el diseño
    const usuario = {
        nombre: "Usuario",
        apellidos: "Ejemplo",
        email: "usuario@ejemplo.com",
        telefono: "4770000000",
        rol: "Cliente"
    };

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

                    <div className="profile-links">

                        <Link to="/direcciones">
                            Mis direcciones
                        </Link>

                        <Link to="/pedidos">
                            Mis pedidos
                        </Link>

                    </div>

                </aside>

                {/* FORMULARIO */}
                <section className="profile-form-container">

                    <h2>Información personal</h2>

                    <p className="profile-description">
                        Mantén tus datos actualizados.
                    </p>

                    <form className="profile-form">

                        <div className="profile-fields">

                            <div className="profile-field">

                                <label htmlFor="nombre">
                                    Nombre
                                </label>

                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre"
                                    defaultValue={usuario.nombre}
                                    autoComplete="given-name"
                                />

                            </div>

                            <div className="profile-field">

                                <label htmlFor="apellidos">
                                    Apellidos
                                </label>

                                <input
                                    type="text"
                                    id="apellidos"
                                    name="apellidos"
                                    defaultValue={usuario.apellidos}
                                    autoComplete="family-name"
                                />

                            </div>

                            <div className="profile-field full-width">

                                <label htmlFor="email">
                                    Correo electrónico
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    defaultValue={usuario.email}
                                    autoComplete="email"
                                />

                            </div>

                            <div className="profile-field full-width">

                                <label htmlFor="telefono">
                                    Teléfono
                                </label>

                                <input
                                    type="tel"
                                    id="telefono"
                                    name="telefono"
                                    defaultValue={usuario.telefono}
                                    autoComplete="tel"
                                />

                            </div>

                        </div>

                        <button
                            type="button"
                            className="profile-save-button"
                        >
                            GUARDAR CAMBIOS
                        </button>

                    </form>

                </section>

            </div>

        </main>
    );
}

export default Profile;

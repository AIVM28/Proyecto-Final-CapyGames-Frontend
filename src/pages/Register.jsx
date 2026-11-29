
import { Link } from "react-router";
import "../Styles/Register.css";

function Register() {
    return (
        <main className="register-page">

            <section className="register-container">

                {/* PRESENTACIÓN */}
                <div className="register-brand">

                    <h2>
                        CAPY<span>GAMES</span>
                    </h2>

                    <p>GAMING EXPERIENCE</p>

                    <div className="register-message">
                        <h3>Una nueva aventura comienza contigo.</h3>

                        <p>
                            Crea tu cuenta y descubre todo
                            lo que CapyGames tiene para ofrecerte.
                        </p>
                    </div>

                </div>

                {/* FORMULARIO */}
                <div className="register-form-container">

                    <div className="register-heading">

                        <h1>Crea tu cuenta</h1>

                        <p>
                            Completa tus datos para registrarte.
                        </p>

                    </div>

                    <form className="register-form">

                        <div className="register-fields">

                            <div className="register-field">
                                <label htmlFor="nombre">Nombre</label>

                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre"
                                    placeholder="Tu nombre"
                                    autoComplete="given-name"
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="apellidos">Apellidos</label>

                                <input
                                    type="text"
                                    id="apellidos"
                                    name="apellidos"
                                    placeholder="Tus apellidos"
                                    autoComplete="family-name"
                                />
                            </div>

                            <div className="register-field full-width">
                                <label htmlFor="email">Correo electrónico</label>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="correo@ejemplo.com"
                                    autoComplete="email"
                                />
                            </div>

                            <div className="register-field full-width">
                                <label htmlFor="telefono">Teléfono</label>

                                <input
                                    type="tel"
                                    id="telefono"
                                    name="telefono"
                                    placeholder="Tu número telefónico"
                                    autoComplete="tel"
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="password">Contraseña</label>

                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="Crea una contraseña"
                                    autoComplete="new-password"
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="confirmPassword">
                                    Confirmar contraseña
                                </label>

                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    placeholder="Repite tu contraseña"
                                    autoComplete="new-password"
                                />
                            </div>

                        </div>

                        <button
                            type="button"
                            className="register-button"
                        >
                            CREAR CUENTA
                        </button>

                    </form>

                    <div className="register-login">

                        <p>
                            ¿Ya tienes una cuenta?
                            {" "}
                            <Link to="/login">
                                Inicia sesión
                            </Link>
                        </p>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Register;

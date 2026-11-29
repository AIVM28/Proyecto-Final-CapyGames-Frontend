
import { Link } from "react-router";
import "../Styles/Login.css";

function Login() {
    return (
        <main className="login-page">

            <section className="login-container">

                {/* PRESENTACIÓN */}
                <div className="login-brand">

                    <h2>
                        CAPY<span>GAMES</span>
                    </h2>

                    <p>GAMING EXPERIENCE</p>

                    <div className="login-message">
                        <h3>Tu próxima aventura te espera.</h3>

                        <p>
                            Accede a tu cuenta y continúa
                            descubriendo nuevos mundos.
                        </p>
                    </div>

                </div>

                {/* FORMULARIO */}
                <div className="login-form-container">

                    <div className="login-heading">

                        <h1>Bienvenido de nuevo</h1>

                        <p>
                            Ingresa tus datos para iniciar sesión.
                        </p>

                    </div>

                    <form className="login-form">

                        <div className="login-field">

                            <label htmlFor="email">
                                Correo electrónico
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="correo@ejemplo.com"
                                autoComplete="email"
                            />

                        </div>

                        <div className="login-field">

                            <label htmlFor="password">
                                Contraseña
                            </label>

                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Ingresa tu contraseña"
                                autoComplete="current-password"
                            />

                        </div>

                        <button
                            type="button"
                            className="login-button"
                        >
                            INICIAR SESIÓN
                        </button>

                    </form>

                    <div className="login-register">

                        <p>
                            ¿No tienes una cuenta?
                            {" "}
                            <Link to="/registro">
                                Regístrate aquí
                            </Link>
                        </p>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Login;

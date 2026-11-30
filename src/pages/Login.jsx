import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import "../Styles/Login.css";

function Login() {
    const { login } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        if (!email.trim() || !password.trim()) {
            showToast("Completa todos los campos.", "warning");
            return;
        }

        setLoading(true);

        try {
            await login({ email, password });

            showToast("¡Bienvenido a CapyGames!", "success");

            const destination = location.state?.from?.pathname || "/";
            navigate(destination, { replace: true });
        } catch (err) {
            showToast(
                err.message || "No fue posible iniciar sesión.",
                "error"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="login-page">
            <section className="login-container">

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

                <div className="login-form-container">
                    <div className="login-heading">
                        <h1>Bienvenido de nuevo</h1>

                        <p>
                            Ingresa tus datos para iniciar sesión.
                        </p>
                    </div>

                    <form className="login-form" onSubmit={handleSubmit}>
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
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                required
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
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "INICIANDO SESIÓN..." : "INICIAR SESIÓN"}
                        </button>
                    </form>

                    <div className="login-register">
                        <p>
                            ¿No tienes una cuenta?{" "}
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

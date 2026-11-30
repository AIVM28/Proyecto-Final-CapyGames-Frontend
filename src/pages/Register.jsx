import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import "../Styles/Register.css";

function Register() {
    const { register } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        nombre: "",
        apellidos: "",
        email: "",
        telefono: "",
        password: "",
        confirmarPassword: "",
    });

    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (form.password !== form.confirmarPassword) {
            showToast("Las contraseñas no coinciden.", "warning");
            return;
        }

        if (form.password.length < 6) {
            showToast(
                "La contraseña debe tener al menos 6 caracteres.",
                "warning"
            );
            return;
        }

        setLoading(true);

        try {
            await register(form);

            showToast("¡Cuenta creada correctamente!", "success");

            setTimeout(() => {
                navigate("/login", {
                    state: {
                        registered: true,
                    },
                });
            }, 1000);
        } catch (err) {
            showToast(
                err.message || "No fue posible crear la cuenta.",
                "error"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="register-page">
            <section className="register-container">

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

                <div className="register-form-container">
                    <div className="register-heading">
                        <h1>Crea tu cuenta</h1>

                        <p>
                            Completa tus datos para registrarte.
                        </p>
                    </div>

                    <form className="register-form" onSubmit={handleSubmit}>
                        <div className="register-fields">

                            <div className="register-field">
                                <label htmlFor="nombre">Nombre</label>

                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre"
                                    placeholder="Tu nombre"
                                    autoComplete="given-name"
                                    value={form.nombre}
                                    onChange={handleChange}
                                    required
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
                                    value={form.apellidos}
                                    onChange={handleChange}
                                    required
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
                                    value={form.email}
                                    onChange={handleChange}
                                    required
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
                                    value={form.telefono}
                                    onChange={handleChange}
                                    required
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
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="confirmarPassword">
                                    Confirmar contraseña
                                </label>

                                <input
                                    type="password"
                                    id="confirmarPassword"
                                    name="confirmarPassword"
                                    placeholder="Repite tu contraseña"
                                    autoComplete="new-password"
                                    value={form.confirmarPassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="register-button"
                            disabled={loading}
                        >
                            {loading ? "CREANDO CUENTA..." : "CREAR CUENTA"}
                        </button>
                    </form>

                    <div className="register-login">
                        <p>
                            ¿Ya tienes una cuenta?{" "}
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

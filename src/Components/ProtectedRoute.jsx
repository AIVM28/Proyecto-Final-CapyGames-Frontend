
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, role }) {

    const {
        isAuthenticated,
        isAdmin,
        loadingSession
    } = useAuth();

    const location = useLocation();

    // Esperar a comprobar la sesión.
    if (loadingSession) {
        return (
            <main role="status">
                Verificando sesión...
            </main>
        );
    }

    // Si no hay sesión, enviar al login.
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    // Las rutas administrativas requieren rol de administrador.
    if (role === "Administrador" && !isAdmin) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import authService from "../services/authService";
import {
    TOKEN_KEY,
    USER_KEY,
    clearAuthStorage,
    setToken,
} from "../services/api";

const AuthContext = createContext(null);

function readStoredUser() {
    try {
        const stored = localStorage.getItem(USER_KEY);
        return stored ? JSON.parse(stored) : null;
    } catch {
        localStorage.removeItem(USER_KEY);
        return null;
    }
}

function saveUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function AuthProvider({ children }) {
    const [token, setTokenState] = useState(
        () => localStorage.getItem(TOKEN_KEY)
    );

    const [user, setUser] = useState(readStoredUser);

    const [loadingSession, setLoadingSession] = useState(
        Boolean(localStorage.getItem(TOKEN_KEY))
    );

    function logout() {
        clearAuthStorage();
        setTokenState(null);
        setUser(null);
        setLoadingSession(false);
    }

    useEffect(() => {
        let active = true;

        if (!token) {
            setLoadingSession(false);
            return;
        }

        authService.perfil()
            .then((profile) => {
                if (!active) return;

                setUser(profile);
                saveUser(profile);
            })
            .catch((error) => {
                if (!active) return;

                if (error.status === 401 || error.status === 403) {
                    logout();
                }
            })
            .finally(() => {
                if (active) {
                    setLoadingSession(false);
                }
            });

        return () => {
            active = false;
        };
    }, [token]);

    async function login(credentials) {
        const response = await authService.login(credentials);

        if (!response?.token || !response?.usuario) {
            throw new Error(
                "La respuesta del servidor no contiene los datos esperados."
            );
        }

        setToken(response.token);

        saveUser(response.usuario);

        setTokenState(response.token);
        setUser(response.usuario);
        setLoadingSession(false);

        return response.usuario;
    }

    async function register(datos) {
        return authService.registro(datos);
    }

    function updateUser(updatedUser) {
        setUser(updatedUser);
        saveUser(updatedUser);
    }

    const role = (
        user?.rol ||
        user?.Rol ||
        ""
    ).toString().toLowerCase();

    const value = {
        token,
        user,
        loadingSession,
        isAuthenticated: Boolean(token && user),
        isAdmin: role === "administrador",
        login,
        register,
        logout,
        updateUser,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth debe utilizarse dentro de AuthProvider"
        );
    }

    return context;
}

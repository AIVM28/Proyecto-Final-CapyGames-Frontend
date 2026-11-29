import { apiRequest } from "./api";

const authService = {
    registro(datos) {
        return apiRequest("/api/Auth/registro", {
            method: "POST",
            body: datos,
            auth: false,
        });
    },

    login(datos) {
        return apiRequest("/api/Auth/login", {
            method: "POST",
            body: datos,
            auth: false,
        });
    },

    perfil() {
        return apiRequest("/api/Auth/perfil");
    },

    actualizarPerfil(datos) {
        return apiRequest("/api/Auth/perfil", {
            method: "PUT",
            body: datos,
        });
    },
};

export default authService;

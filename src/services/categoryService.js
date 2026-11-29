import { apiRequest } from "./api";

const categoryService = {
    obtenerTodas() {
        return apiRequest("/api/categorias");
    },

    obtenerPorId(id) {
        return apiRequest(`/api/categorias/${id}`);
    },

    crear(datos) {
        return apiRequest("/api/categorias", {
            method: "POST",
            body: datos,
        });
    },

    actualizar(id, datos) {
        return apiRequest(`/api/categorias/${id}`, {
            method: "PUT",
            body: datos,
        });
    },

    eliminar(id) {
        return apiRequest(`/api/categorias/${id}`, {
            method: "DELETE",
        });
    },
};

export default categoryService;

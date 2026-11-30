
import { apiRequest } from "./api";

const categoriaService = {
    // Consultar categorías activas.
    obtenerTodas() {
        return apiRequest("/api/Categorias", {
            auth: false
        });
    },

    // Crear categoría (administrador).
    crear(categoria) {
        return apiRequest("/api/Categorias", {
            method: "POST",
            body: categoria
        });
    },

    // Actualizar categoría (administrador).
    actualizar(id, categoria) {
        return apiRequest(`/api/Categorias/${id}`, {
            method: "PUT",
            body: categoria
        });
    },

    // Desactivar categoría (administrador).
    desactivar(id) {
        return apiRequest(`/api/Categorias/${id}`, {
            method: "DELETE"
        });
    }
};

export default categoriaService;

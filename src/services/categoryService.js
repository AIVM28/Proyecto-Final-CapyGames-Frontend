import { apiRequest } from "./api";

const categoryService = {
    // Consultar categorías activas.
    obtenerTodas() {
        return apiRequest("/api/Categorias", {
            auth: false,
        });
    },

    // Obtener una categoría por ID.
    // El backend todavía no tiene un endpoint GET por ID.
    // Por eso buscamos dentro de las categorías disponibles.
    async obtenerPorId(id) {
        const categorias = await apiRequest("/api/Categorias", {
            auth: false,
        });

        if (!Array.isArray(categorias)) {
            throw new Error("Formato de categorías inválido.");
        }

        return (
            categorias.find(
                (categoria) => String(categoria.id) === String(id)
            ) ?? null
        );
    },

    // Crear categoría.
    crear(datos) {
        return apiRequest("/api/Categorias", {
            method: "POST",
            body: datos,
        });
    },

    // Actualizar categoría.
    actualizar(id, datos) {
        return apiRequest(`/api/Categorias/${id}`, {
            method: "PUT",
            body: datos,
        });
    },

    // Desactivar categoría.
    desactivar(id) {
        return apiRequest(`/api/Categorias/${id}`, {
            method: "DELETE",
        });
    },
};

export default categoryService;
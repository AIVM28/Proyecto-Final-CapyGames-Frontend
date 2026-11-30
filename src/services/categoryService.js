
import { apiRequest } from "./api";

const categoryService = {
    // Consultar categorías activas para el catálogo público.
    obtenerTodas() {
        return apiRequest("/api/Categorias", {
            auth: false,
        });
    },

    // Consultar todas las categorías para administración.
    // Requiere el endpoint administrativo de la API.
    obtenerTodasAdmin() {
        return apiRequest("/api/admin/categorias");
    },

    // Obtener una categoría por ID, incluyendo inactivas.
    async obtenerPorId(id) {
        const response = await this.obtenerTodasAdmin();

        const categorias = Array.isArray(response)
            ? response
            : response?.data ??
              response?.categorias ??
              response?.items ??
              [];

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

    // Reactivar categoría.
    reactivar(categoria) {
        return apiRequest(`/api/Categorias/${categoria.id}`, {
            method: "PUT",
            body: {
                nombre: categoria.nombre,
                descripcion: categoria.descripcion,
                activa: true,
            },
        });
    },
};

export default categoryService;

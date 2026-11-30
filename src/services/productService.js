
import { apiRequest } from "./api";

const productService = {
    // Obtener todos los productos activos.
    // Permite filtrar por categoría y buscar por nombre.
    obtenerTodos({ categoriaId, buscar } = {}) {
        const params = new URLSearchParams();

        if (categoriaId !== undefined && categoriaId !== null && categoriaId !== "") {
            params.append("categoriaId", categoriaId);
        }

        if (buscar?.trim()) {
            params.append("buscar", buscar.trim());
        }

        const query = params.toString();
        const endpoint = `/api/Productos${query ? `?${query}` : ""}`;

        return apiRequest(endpoint, {
            auth: false
        });
    },

    // Obtener un producto por su ID.
    obtenerPorId(id) {
        return apiRequest(`/api/Productos/${id}`, {
            auth: false
        });
    },

    // Crear producto (administrador).
    crear(producto) {
        return apiRequest("/api/Productos", {
            method: "POST",
            body: producto
        });
    },

    // Actualizar producto (administrador).
    actualizar(id, producto) {
        return apiRequest(`/api/Productos/${id}`, {
            method: "PUT",
            body: producto
        });
    },

    // Desactivar producto (administrador).
    desactivar(id) {
        return apiRequest(`/api/Productos/${id}`, {
            method: "DELETE"
        });
    }
};

export default productService;

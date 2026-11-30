import { apiRequest } from "./api";

const productService = {
    obtenerTodos({ categoriaId, buscar } = {}) {
        const params = new URLSearchParams();

        if (categoriaId !== undefined && categoriaId !== null && categoriaId !== "") {
            params.append("categoriaId", categoriaId);
        }

        if (buscar?.trim()) {
            params.append("buscar", buscar.trim());
        }

        const query = params.toString();

        return apiRequest(`/api/Productos${query ? `?${query}` : ""}`, {
            auth: false,
        });
    },

    obtenerPorId(id) {
        return apiRequest(`/api/Productos/${id}`, {
            auth: false,
        });
    },

    crear(producto) {
        return apiRequest("/api/Productos", {
            method: "POST",
            body: producto,
        });
    },

    actualizar(id, producto) {
        return apiRequest(`/api/Productos/${id}`, {
            method: "PUT",
            body: producto,
        });
    },

    desactivar(id) {
        return apiRequest(`/api/Productos/${id}`, {
            method: "DELETE",
        });
    },

    eliminar(id) {
        return apiRequest(`/api/Productos/${id}`, {
            method: "DELETE",
        });
    },
};

export default productService;

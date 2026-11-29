import { apiRequest } from "./api";

const productService = {
    obtenerTodos(params = {}) {
        const query = new URLSearchParams();

        if (params.categoriaId) query.append("categoriaId", params.categoriaId);
        if (params.buscar) query.append("buscar", params.buscar);

        const qs = query.toString();

        return apiRequest(`/api/productos${qs ? `?${qs}` : ""}`);
    },

    obtenerPorId(id) {
        return apiRequest(`/api/productos/${id}`);
    },

    crear(datos) {
        return apiRequest("/api/productos", {
            method: "POST",
            body: datos,
        });
    },

    actualizar(id, datos) {
        return apiRequest(`/api/productos/${id}`, {
            method: "PUT",
            body: datos,
        });
    },

    eliminar(id) {
        return apiRequest(`/api/productos/${id}`, {
            method: "DELETE",
        });
    },
};

export default productService;

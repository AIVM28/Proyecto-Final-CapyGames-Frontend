import { apiRequest } from "./api";

const adminService = {
    obtenerResumen() {
        return apiRequest("/api/admin/resumen");
    },

    obtenerPedidos(estado = "") {
        const params = new URLSearchParams();

        if (estado?.trim()) {
            params.append("estado", estado.trim());
        }

        const query = params.toString();

        return apiRequest(`/api/admin/pedidos${query ? `?${query}` : ""}`);
    },

    actualizarEstado(id, estado) {
        return apiRequest(`/api/admin/pedidos/${id}/estado`, {
            method: "PUT",
            body: { estado },
        });
    },

    actualizarEstadoPedido(id, estado) {
        return this.actualizarEstado(id, estado);
    },
};

export default adminService;

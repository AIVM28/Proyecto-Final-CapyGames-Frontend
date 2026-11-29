import { apiRequest } from "./api";

const adminService = {
    obtenerResumen() {
        return apiRequest("/api/admin/resumen");
    },

    obtenerPedidos() {
        return apiRequest("/api/admin/pedidos");
    },

    actualizarEstadoPedido(id, estado) {
        return apiRequest(`/api/admin/pedidos/${id}/estado`, {
            method: "PUT",
            body: { estado },
        });
    },
};

export default adminService;

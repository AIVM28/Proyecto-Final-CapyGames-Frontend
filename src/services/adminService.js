
import { apiRequest } from "./api";

const adminService = {
    // Obtener estadísticas del panel administrativo.
    obtenerResumen() {
        return apiRequest("/api/admin/resumen");
    },

    // Obtener pedidos, opcionalmente filtrados por estado.
    obtenerPedidos(estado = "") {
        const params = new URLSearchParams();

        if (estado?.trim()) {
            params.append("estado", estado.trim());
        }

        const query = params.toString();

        return apiRequest(
            `/api/admin/pedidos${query ? `?${query}` : ""}`
        );
    },

    // Actualizar el estado de un pedido.
    actualizarEstado(id, estado) {
        return apiRequest(`/api/admin/pedidos/${id}/estado`, {
            method: "PUT",
            body: { estado },
        });
    },

    // Método utilizado por AdminOrders.jsx.
    actualizarEstadoPedido(id, estado) {
        return this.actualizarEstado(id, estado);
    },
};

export default adminService;

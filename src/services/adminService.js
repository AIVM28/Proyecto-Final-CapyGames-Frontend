
import { apiRequest } from "./api";

const adminService = {

    // Obtener estadísticas del dashboard.
    obtenerResumen() {
        return apiRequest("/api/admin/resumen");
    },

    // Obtener todos los pedidos.
    // Permite filtrar por estado.
    obtenerPedidos(estado = "") {
        const params = new URLSearchParams();

        if (estado.trim()) {
            params.append("estado", estado);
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
            body: { estado }
        });
    }
};

export default adminService;


import { apiRequest } from "./api";

const pedidoService = {

    // Crear un pedido desde el checkout.
    crear(direccionId, metodoPago) {
        return apiRequest("/api/Pedidos", {
            method: "POST",
            body: {
                direccionId,
                metodoPago
            }
        });
    },

    // Obtener el historial de pedidos del cliente.
    obtenerTodos() {
        return apiRequest("/api/Pedidos");
    },

    // Consultar el detalle de un pedido.
    obtenerPorId(id) {
        return apiRequest(`/api/Pedidos/${id}`);
    },

    // Cancelar un pedido pendiente.
    cancelar(id) {
        return apiRequest(`/api/Pedidos/${id}/cancelar`, {
            method: "PUT"
        });
    }
};

export default pedidoService;

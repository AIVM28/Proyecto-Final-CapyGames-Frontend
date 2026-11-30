
import { apiRequest } from "./api";

const direccionService = {
    // Obtener direcciones del cliente autenticado.
    obtenerTodas() {
        return apiRequest("/api/Direcciones");
    },

    // Alias utilizado por la implementación de Cuenta y Pedido.
    obtenerTodos() {
        return this.obtenerTodas();
    },

    // Registrar una dirección.
    crear(direccion) {
        return apiRequest("/api/Direcciones", {
            method: "POST",
            body: direccion,
        });
    },

    // Alias utilizado por la implementación de Cuenta.
    agregar(direccion) {
        return this.crear(direccion);
    },

    // Actualizar una dirección.
    actualizar(id, direccion) {
        return apiRequest(`/api/Direcciones/${id}`, {
            method: "PUT",
            body: direccion,
        });
    },

    // Eliminar una dirección.
    eliminar(id) {
        return apiRequest(`/api/Direcciones/${id}`, {
            method: "DELETE",
        });
    },
};

export default direccionService;


import { apiRequest } from "./api";

const direccionService = {

    // Obtener las direcciones del cliente autenticado.
    obtenerTodas() {
        return apiRequest("/api/Direcciones");
    },

    // Registrar una nueva dirección.
    crear(direccion) {
        return apiRequest("/api/Direcciones", {
            method: "POST",
            body: direccion
        });
    },

    // Actualizar una dirección existente.
    actualizar(id, direccion) {
        return apiRequest(`/api/Direcciones/${id}`, {
            method: "PUT",
            body: direccion
        });
    },

    // Eliminar una dirección.
    eliminar(id) {
        return apiRequest(`/api/Direcciones/${id}`, {
            method: "DELETE"
        });
    }
};

export default direccionService;

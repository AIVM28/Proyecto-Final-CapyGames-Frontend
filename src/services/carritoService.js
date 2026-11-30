
import { apiRequest } from "./api";

const carritoService = {
    // Consultar el carrito del usuario autenticado.
    obtener() {
        return apiRequest("/api/Carrito");
    },

    // Agregar un producto.
    agregarItem(productoId, cantidad) {
        return apiRequest("/api/Carrito/items", {
            method: "POST",
            body: {
                productoId,
                cantidad
            }
        });
    },

    // Actualizar la cantidad de un artículo.
    actualizarItem(id, cantidad) {
        return apiRequest(`/api/Carrito/items/${id}`, {
            method: "PUT",
            body: {
                cantidad
            }
        });
    },

    // Eliminar un artículo.
    eliminarItem(id) {
        return apiRequest(`/api/Carrito/items/${id}`, {
            method: "DELETE"
        });
    }
};

export default carritoService;

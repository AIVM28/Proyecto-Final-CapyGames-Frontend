
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState
} from "react";

import carritoService from "../services/carritoService";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {

    const {
        token,
        isAuthenticated,
        isAdmin,
        loadingSession
    } = useAuth();

    const [carrito, setCarrito] = useState(null);
    const [loading, setLoading] = useState(false);
    const [updating, setUpdating] = useState(false);
    const [error, setError] = useState(null);

    // Consultar el carrito desde la API.
    const obtenerCarrito = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const respuesta = await carritoService.obtener();

            setCarrito(respuesta);

            return respuesta;

        } catch (err) {
            setError(err.message || "No se pudo obtener el carrito.");
            throw err;

        } finally {
            setLoading(false);
        }
    }, []);

    // Agregar un producto al carrito.
    const agregarProducto = useCallback(async (productoId, cantidad = 1) => {
        setUpdating(true);
        setError(null);

        try {
            const respuesta = await carritoService.agregarItem(
                productoId,
                cantidad
            );

            setCarrito(respuesta);

            return respuesta;

        } catch (err) {
            setError(err.message || "No se pudo agregar el producto.");
            throw err;

        } finally {
            setUpdating(false);
        }
    }, []);

    // Actualizar la cantidad de un artículo.
    const actualizarCantidad = useCallback(async (itemId, cantidad) => {
        setUpdating(true);
        setError(null);

        try {
            const respuesta = await carritoService.actualizarItem(
                itemId,
                cantidad
            );

            setCarrito(respuesta);

            return respuesta;

        } catch (err) {
            setError(err.message || "No se pudo actualizar la cantidad.");
            throw err;

        } finally {
            setUpdating(false);
        }
    }, []);

    // Eliminar un artículo del carrito.
    const eliminarProducto = useCallback(async (itemId) => {
        setUpdating(true);
        setError(null);

        try {
            await carritoService.eliminarItem(itemId);

            // El DELETE devuelve 204 No Content.
            // Por eso volvemos a consultar el carrito.
            return await obtenerCarrito();

        } catch (err) {
            setError(err.message || "No se pudo eliminar el producto.");
            throw err;

        } finally {
            setUpdating(false);
        }
    }, [obtenerCarrito]);

    // Cargar el carrito cuando existe una sesión de cliente.
    useEffect(() => {

        if (loadingSession) return;

       if (!isAuthenticated || isAdmin) {
            /* eslint-disable react-hooks/set-state-in-effect */
            setCarrito(null);
            setError(null);
            setLoading(false);
            /* eslint-enable react-hooks/set-state-in-effect */

            return;
        }

        obtenerCarrito().catch(() => {});

    }, [
        token,
        isAuthenticated,
        isAdmin,
        loadingSession,
        obtenerCarrito
    ]);

    // Calcular las unidades totales del carrito.
    const itemCount = useMemo(() => {
        return (carrito?.items || []).reduce(
            (total, item) => total + item.cantidad,
            0
        );
    }, [carrito]);

    const value = {
        carrito,
        items: carrito?.items || [],

        itemCount,

        subtotal: carrito?.subtotal ?? 0,
        costoEnvio: carrito?.costoEnvio ?? 0,
        total: carrito?.total ?? 0,

        loading,
        updating,
        error,

        obtenerCarrito,
        agregarProducto,
        actualizarCantidad,
        eliminarProducto
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

// Hook para consumir el carrito desde cualquier componente.
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart debe utilizarse dentro de CartProvider."
        );
    }

    return context;
}

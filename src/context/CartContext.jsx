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

    // Agregar producto. Recibe el objeto para validar actividad y stock antes de llamar a la API.
    const agregarProducto = useCallback(async (producto, cantidad = 1) => {
        if (!producto || !Number.isInteger(Number(producto.id)) || Number(producto.id) <= 0) {
            throw new Error("No se recibió un producto válido.");
        }

        if (producto.activo !== true) {
            throw new Error("Este producto no está disponible.");
        }

        const stock = Number(producto.stock);

        if (!Number.isFinite(stock) || stock <= 0) {
            throw new Error("Este producto está agotado.");
        }

        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            throw new Error("La cantidad debe ser mayor a cero.");
        }

        const itemExistente = (carrito?.items || []).find(
            (item) => Number(item.productoId) === Number(producto.id)
        );

        const cantidadExistente = Number(itemExistente?.cantidad || 0);

        if (cantidadExistente + cantidad > stock) {
            throw new Error("La cantidad solicitada supera el stock disponible.");
        }

        setUpdating(true);
        setError(null);

        try {
            const respuesta = await carritoService.agregarItem(
                producto.id,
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
    }, [carrito]);

    // Actualizar cantidad. También se comprueba localmente, pero el backend vuelve a validar.
    const actualizarCantidad = useCallback(async (itemId, cantidad) => {
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            throw new Error("La cantidad debe ser mayor a cero.");
        }

        const item = (carrito?.items || []).find(
            (actual) => Number(actual.id) === Number(itemId)
        );

        if (item) {
            const stock = Number(item.stockDisponible);

            if (item.productoActivo !== true || stock <= 0) {
                throw new Error("Este producto ya no está disponible.");
            }

            if (cantidad > stock) {
                throw new Error("La cantidad solicitada supera el stock disponible.");
            }
        }

        setUpdating(true);
        setError(null);

        try {
            const respuesta = await carritoService.actualizarItem(itemId, cantidad);
            setCarrito(respuesta);
            return respuesta;
        } catch (err) {
            setError(err.message || "No se pudo actualizar la cantidad.");
            throw err;
        } finally {
            setUpdating(false);
        }
    }, [carrito]);

    // Eliminar artículo del carrito.
    const eliminarProducto = useCallback(async (itemId) => {
        setUpdating(true);
        setError(null);

        try {
            await carritoService.eliminarItem(itemId);
            return await obtenerCarrito();
        } catch (err) {
            setError(err.message || "No se pudo eliminar el producto.");
            throw err;
        } finally {
            setUpdating(false);
        }
    }, [obtenerCarrito]);

   // Cargar el carrito cuando existe una sesión de cliente.

    /* eslint-disable react-hooks/set-state-in-effect -- Sincroniza el carrito cuando cambia la sesión del usuario. */
    useEffect(() => {
        if (loadingSession) return;

        if (!isAuthenticated || isAdmin) {
            setCarrito(null);
            setError(null);
            setLoading(false);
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
/* eslint-enable react-hooks/set-state-in-effect */
    const itemCount = useMemo(() => {
        return (carrito?.items || []).reduce(
            (total, item) => total + Number(item.cantidad || 0),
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

    // eslint-disable-next-line react-refresh/only-export-components
    export function useCart() {
        const context = useContext(CartContext);

        if (!context) {
            throw new Error("useCart debe utilizarse dentro de CartProvider.");
        }

        return context;
    }


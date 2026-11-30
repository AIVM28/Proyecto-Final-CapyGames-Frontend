import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const removeToast = useCallback((id) => {
        setToasts((previous) =>
            previous.filter((toast) => toast.id !== id)
        );
    }, []);

    const showToast = useCallback((message, type = "info", duration = 4000) => {
        const id = Date.now() + Math.random();

        setToasts((previous) => [
            ...previous,
            {
                id,
                message,
                type,
                duration,
            },
        ]);

        if (duration > 0) {
            setTimeout(() => {
                removeToast(id);
            }, duration);
        }
    }, [removeToast]);

    return (
        <ToastContext.Provider
            value={{
                toasts,
                showToast,
                removeToast,
            }}
        >
            {children}
        </ToastContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error(
            "useToast debe utilizarse dentro de ToastProvider"
        );
    }

    return context;
}

import { useToast } from "../context/ToastContext";
import "../Styles/Toast.css";

const toastIcons = {
    success: "✓",
    error: "✕",
    warning: "!",
    info: "i",
};

const toastTitles = {
    success: "Éxito",
    error: "Error",
    warning: "Atención",
    info: "Información",
};

function ToastContainer() {
    const { toasts, removeToast } = useToast();

    return (
        <div className="toast-container">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`toast toast-${toast.type}`}
                >
                    <div className="toast-icon">
                        {toastIcons[toast.type] || toastIcons.info}
                    </div>

                    <div className="toast-content">
                        <strong className="toast-title">
                            {toastTitles[toast.type] || toastTitles.info}
                        </strong>

                        <p className="toast-message">
                            {toast.message}
                        </p>
                    </div>

                    <button
                        className="toast-close"
                        onClick={() => removeToast(toast.id)}
                        aria-label="Cerrar notificación"
                    >
                        ×
                    </button>

                    {toast.duration > 0 && (
                        <div
                            className="toast-progress"
                            style={{
                                animationDuration: `${toast.duration}ms`,
                            }}
                        />
                    )}
        </div>
            ))}
        </div>
    );
}

export default ToastContainer;

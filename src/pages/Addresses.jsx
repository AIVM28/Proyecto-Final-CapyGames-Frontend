import { useEffect, useState } from "react";
import direccionService from "../services/direccionService";
import "../Styles/Addresses.css";

const formularioInicial = {
    calle: "",
    numeroExterior: "",
    numeroInterior: "",
    colonia: "",
    ciudad: "",
    estado: "",
    codigoPostal: "",
    referencias: "",
    predeterminada: false,
};

function Addresses() {
    const [direcciones, setDirecciones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [guardando, setGuardando] = useState(false);
    const [eliminandoId, setEliminandoId] = useState(null);
    const [estableciendoId, setEstableciendoId] = useState(null);
    const [editandoId, setEditandoId] = useState(null);
    const [formulario, setFormulario] = useState(formularioInicial);

    const cargarDirecciones = async () => {
        setCargando(true);
        try {
            const datos = await direccionService.obtenerTodos();
            setDirecciones(Array.isArray(datos) ? datos : []);
            setError("");
        } catch (err) {
            console.error("Error al cargar direcciones:", err);
            setError(err.message || "No fue posible cargar las direcciones.");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
        cargarDirecciones();
    }, []);

    const manejarCambio = (e) => {
        const { name, value, checked, type } = e.target;
        setFormulario((anterior) => ({
            ...anterior,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setError("");
        setMensaje("");
        setGuardando(true);

        const payload = {
            calle: formulario.calle.trim(),
            numeroExterior: formulario.numeroExterior.trim(),
            numeroInterior: formulario.numeroInterior.trim() || null,
            colonia: formulario.colonia.trim(),
            ciudad: formulario.ciudad.trim(),
            estado: formulario.estado.trim(),
            codigoPostal: formulario.codigoPostal.trim(),
            referencias: formulario.referencias.trim() || null,
            predeterminada: formulario.predeterminada,
        };

        try {
            if (editandoId !== null) {
                await direccionService.actualizar(editandoId, payload);
                setMensaje("Dirección actualizada correctamente.");
            } else {
                await direccionService.agregar(payload);
                setMensaje("Dirección guardada correctamente.");
            }
            cancelarEdicion();
            await cargarDirecciones();
        } catch (err) {
            console.error("Error al guardar dirección:", err);
            setError(err.message || "No fue posible guardar la dirección.");
        } finally {
            setGuardando(false);
        }
    };


    const iniciarEdicion = (direccion) => {
        setEditandoId(direccion.id);
        setMensaje("");
        setError("");
        setFormulario({
            calle: direccion.calle || "",
            numeroExterior: direccion.numeroExterior || "",
            numeroInterior: direccion.numeroInterior || "",
            colonia: direccion.colonia || "",
            ciudad: direccion.ciudad || "",
            estado: direccion.estado || "",
            codigoPostal: direccion.codigoPostal || "",
            referencias: direccion.referencias || "",
            predeterminada: Boolean(direccion.predeterminada),
        });
    };

    const cancelarEdicion = () => {
        setEditandoId(null);
        setFormulario(formularioInicial);
    };

    const manejarEliminacion = async (direccion) => {
        if (!window.confirm("¿Deseas eliminar esta dirección?")) return;
        setError("");
        setMensaje("");
        setEliminandoId(direccion.id);
        try {
            await direccionService.eliminar(direccion.id);
            setMensaje("Dirección eliminada correctamente.");
            if (editandoId === direccion.id) cancelarEdicion();
            await cargarDirecciones();
        } catch (err) {
            console.error("Error al eliminar dirección:", err);
            setError(err.message || "No fue posible eliminar la dirección.");
        } finally {
            setEliminandoId(null);
        }
    };

    const establecerPredeterminada = async (direccion) => {
        setError("");
        setMensaje("");
        setEstableciendoId(direccion.id);
        try {
            await direccionService.actualizar(direccion.id, {
                calle: direccion.calle,
                numeroExterior: direccion.numeroExterior,
                numeroInterior: direccion.numeroInterior || null,
                colonia: direccion.colonia,
                ciudad: direccion.ciudad,
                estado: direccion.estado,
                codigoPostal: direccion.codigoPostal,
                referencias: direccion.referencias || null,
                predeterminada: true,
            });
            setMensaje("Dirección predeterminada actualizada.");
            await cargarDirecciones();
        } catch (err) {
            console.error("Error al establecer dirección predeterminada:", err);
            setError(err.message || "No fue posible establecer la dirección predeterminada.");
        } finally {
            setEstableciendoId(null);
        }
    };

    const textoDireccion = (direccion) => {
        const numero = direccion.numeroExterior ? ` ${direccion.numeroExterior}` : "";
        const interior = direccion.numeroInterior ? `, Int. ${direccion.numeroInterior}` : "";
        return `${direccion.calle || ""}${numero}${interior}`.trim();
    };

    return (
        <main className="addresses-page">
            <div className="addresses-heading">
                <span>MI CUENTA</span>
                <h1>Mis <strong>direcciones</strong></h1>
                <p>Administra tus direcciones de envío.</p>
            </div>

            <div className="addresses-layout">
                <section className="addresses-list">
                    <h2>Direcciones guardadas</h2>
                    {cargando && <p className="addresses-message">Cargando direcciones...</p>}
                    {!cargando && error && <p className="addresses-message addresses-error">{error}</p>}
                    {!cargando && !error && direcciones.length === 0 && (
                        <p className="addresses-message">No tienes direcciones guardadas.</p>
                    )}
                    {!cargando && direcciones.map((direccion, index) => (
                        <article className="address-card" key={direccion.id ?? index}>
                            <div className="address-card-header">
                                <h3>Dirección {index + 1}</h3>
                                {direccion.predeterminada && (
                                    <span className="address-default">PREDETERMINADA</span>
                                )}
                            </div>
                            <p>{textoDireccion(direccion)}</p>
                            {direccion.colonia && <p>Colonia: {direccion.colonia}</p>}
                            <p>
                                {[direccion.ciudad, direccion.estado].filter(Boolean).join(", ")}
                                {direccion.codigoPostal ? `, C.P. ${direccion.codigoPostal}` : ""}
                            </p>
                            {direccion.referencias && <p>Referencias: {direccion.referencias}</p>}
                            <div className="address-actions">
                                <button type="button" onClick={() => iniciarEdicion(direccion)}>Editar</button>
                                {!direccion.predeterminada && (
                                    <button
                                        type="button"
                                        onClick={() => establecerPredeterminada(direccion)}
                                        disabled={estableciendoId !== null}
                                    >
                                        {estableciendoId === direccion.id ? "Actualizando..." : "Establecer predeterminada"}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    className="address-delete"
                                    onClick={() => manejarEliminacion(direccion)}
                                    disabled={eliminandoId === direccion.id}
                                >
                                    {eliminandoId === direccion.id ? "Eliminando..." : "Eliminar"}
                                </button>
                            </div>
                        </article>
                    ))}
                </section>

                <section className="address-form-container">
                    <h2>{editandoId !== null ? "Editar dirección" : "Agregar dirección"}</h2>
                    {mensaje && <p className="addresses-message addresses-success">{mensaje}</p>}
                    {error && !cargando && <p className="addresses-message addresses-error">{error}</p>}

                    <form className="address-form" onSubmit={manejarEnvio}>
                        <div className="address-field full-width">
                            <label htmlFor="calle">Calle *</label>
                            <input id="calle" name="calle" value={formulario.calle} onChange={manejarCambio} required maxLength={120} />
                        </div>
                        <div className="address-field">
                            <label htmlFor="numeroExterior">Número exterior *</label>
                            <input id="numeroExterior" name="numeroExterior" value={formulario.numeroExterior} onChange={manejarCambio} required maxLength={20} />
                        </div>
                        <div className="address-field">
                            <label htmlFor="numeroInterior">Número interior</label>
                            <input id="numeroInterior" name="numeroInterior" value={formulario.numeroInterior} onChange={manejarCambio} maxLength={20} />
                        </div>
                        <div className="address-field">
                            <label htmlFor="colonia">Colonia *</label>
                            <input id="colonia" name="colonia" value={formulario.colonia} onChange={manejarCambio} required maxLength={100} />
                        </div>
                        <div className="address-field">
                            <label htmlFor="codigoPostal">Código postal *</label>
                            <input id="codigoPostal" name="codigoPostal" value={formulario.codigoPostal} onChange={manejarCambio} required maxLength={10} />
                        </div>
                        <div className="address-field">
                            <label htmlFor="ciudad">Ciudad *</label>
                            <input id="ciudad" name="ciudad" value={formulario.ciudad} onChange={manejarCambio} required maxLength={100} />
                        </div>
                        <div className="address-field">
                            <label htmlFor="estado">Estado *</label>
                            <input id="estado" name="estado" value={formulario.estado} onChange={manejarCambio} required maxLength={100} />
                        </div>
                        <div className="address-field full-width">
                            <label htmlFor="referencias">Referencias</label>
                            <textarea id="referencias" name="referencias" rows={3} value={formulario.referencias} onChange={manejarCambio} maxLength={500} placeholder="Indicaciones para localizar el domicilio" />
                        </div>
                        <div className="address-checkbox">
                            <input id="predeterminada" name="predeterminada" type="checkbox" checked={formulario.predeterminada} onChange={manejarCambio} />
                            <label htmlFor="predeterminada">Establecer como dirección predeterminada</label>
                        </div>
                        <button className="address-save-button" type="submit" disabled={guardando}>
                            {guardando ? "Guardando..." : editandoId !== null ? "Actualizar dirección" : "Guardar dirección"}
                        </button>
                        {editandoId !== null && (
                            <button className="address-cancel-button" type="button" onClick={cancelarEdicion} disabled={guardando}>
                                Cancelar edición
                            </button>
                        )}
                    </form>
                </section>
            </div>
        </main>
    );
}

export default Addresses;
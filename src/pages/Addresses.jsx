
import "../Styles/Addresses.css";

function Addresses() {

    // Direcciones de prueba para el diseño
    const direcciones = [
        {
            id: 1,
            etiqueta: "Casa",
            calle: "Av. Universidad",
            numeroExterior: "123",
            numeroInterior: "",
            colonia: "Centro",
            ciudad: "León",
            estado: "Guanajuato",
            codigoPostal: "37000",
            referencias: "Casa de fachada blanca.",
            predeterminada: true
        },
        {
            id: 2,
            etiqueta: "Trabajo",
            calle: "Blvd. Campestre",
            numeroExterior: "456",
            numeroInterior: "2B",
            colonia: "Jardines del Moral",
            ciudad: "León",
            estado: "Guanajuato",
            codigoPostal: "37160",
            referencias: "Edificio de oficinas.",
            predeterminada: false
        }
    ];

    return (
        <main className="addresses-page">

            {/* ENCABEZADO */}
            <div className="addresses-heading">

                <span>MI CUENTA</span>

                <h1>
                    Mis <strong>direcciones</strong>
                </h1>

                <p>
                    Administra tus direcciones de envío.
                </p>

            </div>

            <div className="addresses-layout">

                {/* LISTADO DE DIRECCIONES */}
                <section className="addresses-list">

                    <h2>Direcciones guardadas</h2>

                    {direcciones.map((direccion) => (

                        <article
                            className="address-card"
                            key={direccion.id}
                        >

                            <div className="address-card-header">

                                <h3>{direccion.etiqueta}</h3>

                                {direccion.predeterminada && (
                                    <span className="address-default">
                                        PREDETERMINADA
                                    </span>
                                )}

                            </div>

                            <p>
                                {direccion.calle}{" "}
                                {direccion.numeroExterior}

                                {direccion.numeroInterior &&
                                    `, Int. ${direccion.numeroInterior}`}
                            </p>

                            <p>
                                {direccion.colonia}
                            </p>

                            <p>
                                {direccion.ciudad},{" "}
                                {direccion.estado}
                            </p>

                            <p>
                                C.P. {direccion.codigoPostal}
                            </p>

                            <div className="address-actions">

                                <button type="button">
                                    Editar
                                </button>

                                <button
                                    type="button"
                                    className="address-delete"
                                >
                                    Eliminar
                                </button>

                                {!direccion.predeterminada && (
                                    <button type="button">
                                        Hacer predeterminada
                                    </button>
                                )}

                            </div>

                        </article>

                    ))}

                </section>

                {/* FORMULARIO */}
                <section className="address-form-container">

                    <h2>Agregar dirección</h2>

                    <form className="address-form">

                        <div className="address-field full-width">

                            <label htmlFor="etiqueta">
                                Nombre de la dirección
                            </label>

                            <input
                                type="text"
                                id="etiqueta"
                                name="etiqueta"
                                placeholder="Ej. Casa, Trabajo"
                            />

                        </div>

                        <div className="address-field full-width">

                            <label htmlFor="calle">
                                Calle
                            </label>

                            <input
                                type="text"
                                id="calle"
                                name="calle"
                                placeholder="Nombre de la calle"
                            />

                        </div>

                        <div className="address-field">

                            <label htmlFor="numeroExterior">
                                Número exterior
                            </label>

                            <input
                                type="text"
                                id="numeroExterior"
                                name="numeroExterior"
                                placeholder="Número"
                            />

                        </div>

                        <div className="address-field">

                            <label htmlFor="numeroInterior">
                                Número interior
                            </label>

                            <input
                                type="text"
                                id="numeroInterior"
                                name="numeroInterior"
                                placeholder="Opcional"
                            />

                        </div>

                        <div className="address-field full-width">

                            <label htmlFor="colonia">
                                Colonia
                            </label>

                            <input
                                type="text"
                                id="colonia"
                                name="colonia"
                                placeholder="Nombre de la colonia"
                            />

                        </div>

                        <div className="address-field">

                            <label htmlFor="ciudad">
                                Ciudad
                            </label>

                            <input
                                type="text"
                                id="ciudad"
                                name="ciudad"
                                placeholder="Ciudad"
                            />

                        </div>

                        <div className="address-field">

                            <label htmlFor="estado">
                                Estado
                            </label>

                            <input
                                type="text"
                                id="estado"
                                name="estado"
                                placeholder="Estado"
                            />

                        </div>

                        <div className="address-field full-width">

                            <label htmlFor="codigoPostal">
                                Código postal
                            </label>

                            <input
                                type="text"
                                id="codigoPostal"
                                name="codigoPostal"
                                placeholder="Código postal"
                            />

                        </div>

                        <div className="address-field full-width">

                            <label htmlFor="referencias">
                                Referencias
                            </label>

                            <textarea
                                id="referencias"
                                name="referencias"
                                placeholder="Indicaciones adicionales para encontrar la dirección."
                                rows="3"
                            />

                        </div>

                        <div className="address-checkbox">

                            <input
                                type="checkbox"
                                id="predeterminada"
                                name="predeterminada"
                            />

                            <label htmlFor="predeterminada">
                                Marcar como dirección predeterminada
                            </label>

                        </div>

                        <button
                            type="button"
                            className="address-save-button"
                        >
                            GUARDAR DIRECCIÓN
                        </button>

                    </form>

                </section>

            </div>

        </main>
    );
}

export default Addresses;

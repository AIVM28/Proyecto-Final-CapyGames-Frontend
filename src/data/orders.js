
const orders = [
    {
        id: 1,
        folio: "CG-0001",
        fecha: "2026-11-28",
        subtotal: 1398,
        costoEnvio: 0,
        total: 1398,
        metodoPago: "Tarjeta",
        estado: "Pendiente",

        detalles: [
            {
                id: 1,
                nombre: "Cyberpunk 2077",
                cantidad: 1,
                precioUnitario: 799,
                subtotal: 799
            },
            {
                id: 4,
                nombre: "Red Dead Redemption 2",
                cantidad: 1,
                precioUnitario: 599,
                subtotal: 599
            }
        ]
    },
    {
        id: 2,
        folio: "CG-0002",
        fecha: "2026-11-25",
        subtotal: 899,
        costoEnvio: 99,
        total: 998,
        metodoPago: "Transferencia",
        estado: "Enviado",

        detalles: [
            {
                id: 2,
                nombre: "Elden Ring",
                cantidad: 1,
                precioUnitario: 899,
                subtotal: 899
            }
        ]
    },
    {
        id: 3,
        folio: "CG-0003",
        fecha: "2026-11-20",
        subtotal: 699,
        costoEnvio: 99,
        total: 798,
        metodoPago: "Contra entrega",
        estado: "Entregado",

        detalles: [
            {
                id: 3,
                nombre: "Resident Evil 4",
                cantidad: 1,
                precioUnitario: 699,
                subtotal: 699
            }
        ]
    }
];

export default orders;

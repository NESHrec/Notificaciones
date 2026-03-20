const db = require('../config/database');

exports.enviarNotificacion = (req, res) => {
    const { id_pedido, mensaje } = req.body;

    // REGLA ESPECIAL PARA PRUEBAS
    if (mensaje === "FAIL") {
        console.error(`[Error Simulado] Pedido ${id_pedido}: Fallo crítico solicitado.`);
        return res.status(500).json({ 
            status: "error", 
            message: "Internal Server Error simulado" 
        });
    }

    const fecha = new Date().toISOString();

    try {
        const lastID = db.insert({ id_pedido, mensaje, fecha });
        
        console.log(`[Notificación] Pedido ${id_pedido} guardado correctamente.`);
        res.status(200).json({
            status: "success",
            id_registro: lastID,
            data: { id_pedido, mensaje, fecha }
        });
    } catch (err) {
        console.error("Error al guardar notificación:", err.message);
        res.status(500).json({ error: "No se pudo guardar la notificación." });
    }
};

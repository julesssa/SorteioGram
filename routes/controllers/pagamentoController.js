const db = require("../db");

module.exports = {
    finalizarPagamento(req, res) {
        const { usuario_id, plano } = req.body;

        const data = new Date().toISOString();

        db.run(
            "INSERT INTO pagamentos (usuario_id, plano, data) VALUES (?, ?, ?)",
            [usuario_id, plano, data],
            function(err) {
                if (err) return res.json({ success: false });

                return res.json({ success: true });
            }
        );
    }
};

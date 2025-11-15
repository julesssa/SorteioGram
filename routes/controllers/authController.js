const db = require("../db");

module.exports = {
    login(req, res) {
        const { email, senha } = req.body;

        db.get("SELECT * FROM usuarios WHERE email = ? AND senha = ?", [email, senha], (err, user) => {
            if (user) return res.json({ success: true, user });
            return res.json({ success: false, message: "Email ou senha incorretos" });
        });
    },

    register(req, res) {
        const { email, senha } = req.body;

        db.run("INSERT INTO usuarios (email, senha) VALUES (?, ?)", [email, senha], function(err) {
            if (err) {
                return res.json({ success: false, message: "Usuário já existe" });
            }
            return res.json({ success: true, userId: this.lastID });
        });
    }
};

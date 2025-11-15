const express = require("express");
const router = express.Router();

router.get("/sorteio", (req, res) => {
    const numeroSorteado = Math.floor(Math.random() * 1000000) + 1;
    res.json({ resultado: numeroSorteado });
});

module.exports = router;

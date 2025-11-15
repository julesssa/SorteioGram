const express = require("express");
const router = express.Router();
const pagamentoController = require("../controllers/pagamentoController");

router.post("/finalizar", pagamentoController.finalizarPagamento);

module.exports = router;

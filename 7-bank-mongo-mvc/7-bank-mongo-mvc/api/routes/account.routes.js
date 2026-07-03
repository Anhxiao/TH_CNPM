const express = require("express");
const router = express.Router();
const accountController = require("../controllers/account.controller");


router.post("/accounts", accountController.create);


router.get("/accounts/:user", accountController.get);


router.delete("/accounts/:user", accountController.delete);


router.post("/accounts/:user/transactions", accountController.addTransaction);


router.delete("/accounts/:user/transactions/:id", accountController.deleteTransaction);

module.exports = router;
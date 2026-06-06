const express = require("express");

const {
  getAccountsByCustomerIdHandler,
  createAccountHandler,
  updateAccountHandler,
} = require("./accounts.controller");

const router = express.Router();

router.get("/customer/:customerId", getAccountsByCustomerIdHandler);

router.post("/", createAccountHandler);

router.put("/:accountId", updateAccountHandler);

module.exports = router;
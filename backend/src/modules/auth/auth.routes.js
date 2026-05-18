const express = require("express");

const validate = require("../../middlewares/validate.middleware");
const { loginSchema } = require("./auth.validation");
const { loginHandler, logoutHandler } = require("./auth.controller");
const authMiddleware = require("../../middlewares/auth.middleware");
const router = express.Router();

router.post("/login", validate(loginSchema), loginHandler);



router.post("/logout", authMiddleware, logoutHandler);

module.exports = router;

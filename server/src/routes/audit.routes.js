const express = require("express");
const router = express.Router();
const controller = require("../controllers/audit.controller");

router.get("/:issueId", controller.getAuditLogs);

module.exports = router;

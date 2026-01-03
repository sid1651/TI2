const express = require("express");
const router = express.Router();
const controller = require("../controllers/message.controller");

router.post("/", controller.addMessage);
router.get("/:issueId", controller.getMessagesByIssue);

module.exports = router;

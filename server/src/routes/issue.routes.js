const express = require("express");
const router = express.Router();
const controller = require("../controllers/issue.controller");

router.post("/", controller.createIssue);
router.get("/", controller.getAllIssues);
router.patch("/:issueId/status", controller.updateIssueStatus);

module.exports = router;

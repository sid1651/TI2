const Issue = require("../models/Issue");
const { isValidTransition } = require("../services/issueTransition.service");
const { createAuditLog } = require("../services/audit.service");

exports.createIssue = async (req, res) => {
  const issue = await Issue.create(req.body);
  res.status(201).json(issue);
};

exports.getAllIssues = async (req, res) => {
  const issues = await Issue.find().sort({ createdAt: -1 });
  res.json(issues);
};

exports.updateIssueStatus = async (req, res) => {
  const { issueId } = req.params;
  const { nextStatus, actionBy } = req.body;

  const issue = await Issue.findById(issueId);
  if (!issue) return res.status(404).json({ message: "Issue not found" });

  if (!isValidTransition(issue.status, nextStatus)) {
    return res.status(400).json({ message: "Invalid state transition" });
  }

  const prevState = issue.status;
  issue.status = nextStatus;
  await issue.save();

  await createAuditLog(issueId, prevState, nextStatus, actionBy);

  res.json(issue);
};

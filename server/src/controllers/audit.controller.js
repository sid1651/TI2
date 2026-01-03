const AuditLog = require("../models/AuditLog");

exports.getAuditLogs = async (req, res) => {
  const logs = await AuditLog.find({ issueId: req.params.issueId });
  res.json(logs);
};

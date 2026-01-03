const AuditLog = require("../models/AuditLog");

const createAuditLog = async (issueId, fromState, toState, actionBy) => {
  await AuditLog.create({
    issueId,
    fromState,
    toState,
    actionBy,
  });
};

module.exports = { createAuditLog };

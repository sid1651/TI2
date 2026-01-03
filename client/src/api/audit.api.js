import api from "./axios";

export const getAuditLogs = (issueId) =>
  api.get(`/audit/${issueId}`);

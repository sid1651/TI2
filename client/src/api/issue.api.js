import api from "./axios";

export const getIssues = () => api.get("/issues");
export const createIssue = (data) => api.post("/issues", data);
export const updateIssueStatus = (id, data) =>
  api.patch(`/issues/${id}/status`, data);

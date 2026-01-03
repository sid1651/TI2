import api from "./axios";

export const getMessages = (issueId) =>
  api.get(`/messages/${issueId}`);

export const addMessage = (data) =>
  api.post("/messages", data);

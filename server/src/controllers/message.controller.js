const Message = require("../models/Message");

exports.addMessage = async (req, res) => {
  const message = await Message.create(req.body);
  res.status(201).json(message);
};

exports.getMessagesByIssue = async (req, res) => {
  const messages = await Message.find({ issueId: req.params.issueId });
  res.json(messages);
};

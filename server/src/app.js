const express = require("express");
const cors = require("cors");

const issueRoutes = require("./routes/issue.routes");
const messageRoutes = require("./routes/message.routes");
const auditRoutes = require("./routes/audit.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/issues", issueRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/audit", auditRoutes);

module.exports = app;

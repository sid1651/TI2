const mongoose = require("mongoose");
const { ISSUE_STATES } = require("../config/constants");

const issueSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    priority: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "MEDIUM",
    },
    status: {
      type: String,
      enum: Object.values(ISSUE_STATES),
      default: ISSUE_STATES.OPEN,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Issue", issueSchema);

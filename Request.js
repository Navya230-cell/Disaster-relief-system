const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    requestId: {
      type: String,
      required: true,
      unique: true,
    },
    requesterName: {
      type: String,
      required: true,
    },
    contact: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    disasterType: {
      type: String,
      required: true,
    },
    resourceType: {
      type: String,
      required: true,
    },
    peopleAffected: {
      type: Number,
      required: true,
    },
    severity: {
      type: Number,
      required: true,
    },
    priorityScore: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "in progress", "completed", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Request", requestSchema);
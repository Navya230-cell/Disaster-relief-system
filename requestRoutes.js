const express = require("express");
const router = express.Router();

const {
  createRequest,
  getAllRequests,
  searchRequestById,
  getHighestPriorityRequest,
  processHighestPriorityRequest,
  getHeapView,
} = require("../controllers/requestController");

router.post("/", createRequest);
router.get("/", getAllRequests);
router.get("/search/:requestId", searchRequestById);
router.get("/priority/top", getHighestPriorityRequest);
router.put("/priority/process", processHighestPriorityRequest);
router.get("/priority/heap-view", getHeapView);

module.exports = router;
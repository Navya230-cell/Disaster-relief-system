const Request = require("../models/Request");
const RedBlackTree = require("../ds/redBlackTree");
const BinomialHeap = require("../ds/binomialHeap");

const rbTree = new RedBlackTree();
const binomialHeap = new BinomialHeap();

const calculatePriority = (severity, peopleAffected, resourceType) => {
  let resourceWeight = 0;
  const type = resourceType.toLowerCase();

  if (type === "medicine") resourceWeight = 30;
  else if (type === "rescue") resourceWeight = 25;
  else if (type === "food") resourceWeight = 20;
  else if (type === "water") resourceWeight = 15;
  else if (type === "shelter") resourceWeight = 10;

  return Number(severity) * 10 + Number(peopleAffected) + resourceWeight;
};

const createRequest = async (req, res) => {
  try {
    const {
      requestId,
      requesterName,
      contact,
      location,
      disasterType,
      resourceType,
      peopleAffected,
      severity,
    } = req.body;

    if (
      !requestId ||
      !requesterName ||
      !contact ||
      !location ||
      !disasterType ||
      !resourceType ||
      peopleAffected === "" ||
      severity === ""
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingRequest = await Request.findOne({ requestId });

    if (existingRequest) {
      return res.status(400).json({ message: "Request ID already exists" });
    }

    const priorityScore = calculatePriority(
      severity,
      peopleAffected,
      resourceType
    );

    const request = await Request.create({
      requestId,
      requesterName,
      contact,
      location,
      disasterType,
      resourceType,
      peopleAffected: Number(peopleAffected),
      severity: Number(severity),
      priorityScore,
      status: "pending",
    });

    // Red-Black Tree insert
    rbTree.insert(request.requestId, request);

    // Binomial Heap insert
    binomialHeap.insert(request.priorityScore, request);

    res.status(201).json({
      message: "Request added successfully and inserted into data structures",
      request,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllRequests = async (req, res) => {
  try {
    const requests = await Request.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const searchRequestById = async (req, res) => {
  try {
    const { requestId } = req.params;

    let result = rbTree.search(requestId);

    if (!result) {
      result = await Request.findOne({ requestId });

      if (result) {
        rbTree.insert(result.requestId, result);
      }
    }

    if (!result) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const rebuildStructures = async () => {
  const pendingRequests = await Request.find({ status: "pending" });

  pendingRequests.forEach((request) => {
    rbTree.insert(request.requestId, request);
    binomialHeap.insert(request.priorityScore, request);
  });
};

const getHighestPriorityRequest = async (req, res) => {
  try {
    let top = binomialHeap.getMax();

    if (!top) {
      await rebuildStructures();
      top = binomialHeap.getMax();
    }

    if (!top) {
      return res.status(404).json({ message: "No pending requests found" });
    }

    res.json({
      message: "Highest priority request fetched successfully",
      request: top.value,
      priority: top.key,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const processHighestPriorityRequest = async (req, res) => {
  try {
    let extracted = binomialHeap.extractMax();

    if (!extracted) {
      await rebuildStructures();
      extracted = binomialHeap.extractMax();
    }

    if (!extracted) {
      return res.status(404).json({ message: "No requests to process" });
    }

    const updatedRequest = await Request.findOneAndUpdate(
      { requestId: extracted.value.requestId },
      { status: "in progress" },
      { new: true }
    );

    res.json({
      message: "Highest priority request is now in progress",
      request: updatedRequest,
      priority: extracted.priority,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getHeapView = async (req, res) => {
  try {
    let heapData = binomialHeap.toArray();

    if (heapData.length === 0) {
      await rebuildStructures();
      heapData = binomialHeap.toArray();
    }

    res.json(heapData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRequest,
  getAllRequests,
  searchRequestById,
  getHighestPriorityRequest,
  processHighestPriorityRequest,
  getHeapView,
};
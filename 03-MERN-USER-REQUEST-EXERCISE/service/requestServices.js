const mongoose = require("mongoose");
const Request = require("../model/requestSchema");

const EDITABLE_FIELDS = ["loanType", "amount", "tenureMonths", "purpose"];

const createHttpError = (statusCode, message) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

const createRequest = async (payload, userId) => {
  const { loanType, amount, tenureMonths, purpose } = payload || {};
  const request = new Request({
    user: userId,
    loanType,
    amount,
    tenureMonths,
    purpose,
    status: "PENDING",
  });

  await request.save();
  return request;
};

const getMyRequests = async (userId) => {
  return Request.find({ user: userId }).sort({ createdAt: -1 });
};

const getAllRequests = async () => {
  return Request.find()
    .populate("user", "name email role")
    .sort({ createdAt: -1 });
};

const getRequestById = async (id, requester) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid request id");
  }

  const request = await Request.findById(id)
    .populate("user", "name email role")
    .populate("reviewedBy", "name email");

  if (!request) {
    throw createHttpError(404, "Request not found");
  }

  const isOwner = request.user && request.user._id.equals(requester._id);
  if (requester.role !== "ADMIN" && !isOwner) {
    throw createHttpError(403, "Access denied: you can only access your own requests");
  }

  return request;
};

const updateRequest = async (id, payload, requester) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid request id");
  }

  const request = await Request.findById(id);
  if (!request) {
    throw createHttpError(404, "Request not found");
  }

  if (!request.user.equals(requester._id)) {
    throw createHttpError(
      403,
      "Access denied: only the owner can edit or cancel this request"
    );
  }

  if (request.status !== "PENDING") {
    throw createHttpError(
      409,
      `Request is already ${request.status} and cannot be changed`
    );
  }

  const keys = Object.keys(payload || {});
  if (keys.length === 0) {
    throw createHttpError(400, "No fields provided to update");
  }

  const hasDisallowedKey = keys.some((key) => !EDITABLE_FIELDS.includes(key));
  if (hasDisallowedKey) {
    throw createHttpError(
      400,
      "Only loanType, amount, tenureMonths and purpose can be edited"
    );
  }

  for (const field of keys) {
    request[field] = payload[field];
  }

  await request.save();
  return request;
};

const cancelRequest = async (id, requester) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid request id");
  }

  const request = await Request.findById(id);
  if (!request) {
    throw createHttpError(404, "Request not found");
  }

  if (!request.user.equals(requester._id)) {
    throw createHttpError(
      403,
      "Access denied: only the owner can edit or cancel this request"
    );
  }

  if (request.status !== "PENDING") {
    throw createHttpError(
      409,
      `Request is already ${request.status} and cannot be changed`
    );
  }

  request.status = "CANCELLED";
  await request.save();
  return request;
};

const decideRequest = async (id, payload, adminUser) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid request id");
  }

  const request = await Request.findById(id);
  if (!request) {
    throw createHttpError(404, "Request not found");
  }

  if (request.status !== "PENDING") {
    throw createHttpError(
      409,
      `Request is already ${request.status} and cannot be changed`
    );
  }

  const { status, remarks } = payload || {};
  if (status !== "APPROVED" && status !== "REJECTED") {
    throw createHttpError(400, "Status must be APPROVED or REJECTED");
  }

  if (
    status === "REJECTED" &&
    (!remarks || String(remarks).trim().length === 0)
  ) {
    throw createHttpError(400, "Remarks are required when rejecting a request");
  }

  request.status = status;
  request.reviewedBy = adminUser._id;
  request.reviewedAt = new Date();
  if (remarks !== undefined) {
    request.remarks = remarks;
  }

  await request.save();
  return request;
};

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  updateRequest,
  cancelRequest,
  decideRequest,
};

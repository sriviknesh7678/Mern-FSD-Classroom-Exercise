const mongoose = require("mongoose");
const User = require("../model/userSchema");
const Request = require("../model/requestSchema");

const createHttpError = (statusCode, message) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

const getAllUsers = async () => {
  return User.find();
};

const getUserById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid user id");
  }
  const user = await User.findById(id);
  if (!user) {
    throw createHttpError(404, "User not found");
  }
  return user;
};

const getUserRequests = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid user id");
  }
  const user = await User.findById(id);
  if (!user) {
    throw createHttpError(404, "User not found");
  }
  return Request.find({ user: id }).sort({ createdAt: -1 });
};

const deleteUser = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid user id");
  }
  const user = await User.findById(id);
  if (!user) {
    throw createHttpError(404, "User not found");
  }
  if (user.role === "ADMIN") {
    throw createHttpError(403, "ADMIN account cannot be deleted");
  }

  const deleteResult = await Request.deleteMany({ user: id });
  await User.findByIdAndDelete(id);

  return { deletedRequests: deleteResult.deletedCount || 0 };
};

module.exports = {
  getAllUsers,
  getUserById,
  getUserRequests,
  deleteUser,
};

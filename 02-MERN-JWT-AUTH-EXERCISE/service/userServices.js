const mongoose = require("mongoose");
const User = require("../model/userSchema");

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

const updateUser = async (id, payload, requester) => {
  if (
    requester.role !== "ADMIN" &&
    payload &&
    Object.prototype.hasOwnProperty.call(payload, "role")
  ) {
    throw createHttpError(403, "Only ADMIN can change a role");
  }

  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid user id");
  }

  if (!payload || Object.keys(payload).length === 0) {
    throw createHttpError(400, "No fields provided to update");
  }

  const user = await User.findById(id);
  if (!user) {
    throw createHttpError(404, "User not found");
  }

  const allowedFields = ["name", "email", "password", "age", "role"];
  let updatedCount = 0;

  for (const field of allowedFields) {
    if (
      Object.prototype.hasOwnProperty.call(payload, field) &&
      payload[field] !== undefined
    ) {
      user[field] = payload[field];
      updatedCount += 1;
    }
  }

  if (updatedCount === 0) {
    throw createHttpError(400, "No fields provided to update");
  }

  await user.save();
  return user.toJSON();
};

const deleteUser = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid user id");
  }

  const user = await User.findByIdAndDelete(id);
  if (!user) {
    throw createHttpError(404, "User not found");
  }
  return user;
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};

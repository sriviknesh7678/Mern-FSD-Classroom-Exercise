const mongoose = require("mongoose");
const User = require("../model/userSchema");

const createHttpError = (statusCode, message, errors) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  if (errors) {
    err.errors = errors;
  }
  return err;
};

const addUser = async (payload) => {
  const { name, email, password, age, role } = payload || {};
  const userData = { name, email, password, age };
  if (role !== undefined) {
    userData.role = role;
  }
  const user = new User(userData);
  await user.save();
  return user.toJSON();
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

const updateUser = async (id, payload) => {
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

  const updatableFields = ["name", "email", "password", "age", "role"];
  let hasAllowedField = false;

  for (const field of updatableFields) {
    if (Object.prototype.hasOwnProperty.call(payload, field) && payload[field] !== undefined) {
      user[field] = payload[field];
      hasAllowedField = true;
    }
  }

  if (!hasAllowedField) {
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
  addUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};

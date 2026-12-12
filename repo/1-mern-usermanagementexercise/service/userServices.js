const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../model/userSchema");

// Helper to create an error with a status code
const httpError = (statusCode, message, errors) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  if (errors) err.errors = errors;
  return err;
};

// Check plain-text password rules before hashing
const validatePassword = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;
  if (typeof password !== "string" || !regex.test(password)) {
    throw httpError(400, "Validation failed", [
      "Password must be 8+ chars with 1 uppercase, 1 lowercase, and 1 special character",
    ]);
  }
};

const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw httpError(400, "Invalid user ID");
  }
};

// 1. Create User
const createUser = async (data) => {
  validatePassword(data.password);
  const hashedPassword = await bcrypt.hash(data.password, 10);
  const user = await User.create({ ...data, password: hashedPassword });
  const userObj = user.toObject();
  delete userObj.password;
  return userObj;
};

// 2. Get All Users
const getAllUsers = async () => {
  return await User.find();
};

// 3. Get Single User
const getUserById = async (id) => {
  checkId(id);
  const user = await User.findById(id);
  if (!user) throw httpError(404, "User not found");
  return user;
};

// 4. Update User (PATCH)
const updateUser = async (id, data) => {
  checkId(id);
  if (!data || Object.keys(data).length === 0) {
    throw httpError(400, "Request body cannot be empty");
  }
  if (data.password !== undefined) {
    validatePassword(data.password);
    data.password = await bcrypt.hash(data.password, 10);
  }
  const updated = await User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!updated) throw httpError(404, "User not found");
  return updated;
};

// 5. Delete User
const deleteUser = async (id) => {
  checkId(id);
  const deleted = await User.findByIdAndDelete(id);
  if (!deleted) throw httpError(404, "User not found");
  return deleted;
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};

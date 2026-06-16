const userModel = require("../models/user.model");

const createUser = async (userData) => {
  // Validate name
  if (!userData.name) {
    throw new Error("Name is required");
  }

  // Create user
  return await userModel.createUser(userData);
};

const getAllUsers = async () => {
  return await userModel.getAllUsers();
};

const getUserById = async (id) => {
  return await userModel.getUserById(id);
};

const updateUserById = async (id, userData) => {
  return await userModel.updateUserById(id, userData);
};

const deleteUserById = async (id) => {
  return await userModel.deleteUserById(id);
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUserById,
  deleteUserById,
};

const orderModel = require("../models/order.model");
const userService = require("./user.service");
const productService = require("./product.service");
const { ObjectId } = require("mongodb");

const createOrder = async (orderData) => {
  const { userId, productId, quantity } = orderData;

  if (!userId) {
    throw new Error("User ID is required");
  }
  if (!ObjectId.isValid(userId)) {
    throw new Error("Invalid User ID format");
  }

  if (!productId) {
    throw new Error("Product ID is required");
  }
  if (!ObjectId.isValid(productId)) {
    throw new Error("Invalid Product ID format");
  }

  if (quantity === undefined || quantity === null) {
    throw new Error("Quantity is required");
  }
  if (typeof quantity !== "number" || quantity <= 0) {
    throw new Error("Quantity must be a positive number");
  }

  // Verify user exists
  const user = await userService.getUserById(userId);
  if (!user) {
    throw new Error("User does not exist");
  }

  // Verify product exists
  const product = await productService.getProductById(productId);
  if (!product) {
    throw new Error("Product does not exist");
  }

  // Prepare order document with ObjectIds
  const orderDoc = {
    userId: new ObjectId(userId),
    productId: new ObjectId(productId),
    quantity,
    orderDate: orderData.orderDate ? new Date(orderData.orderDate) : new Date(),
  };

  return await orderModel.createOrder(orderDoc);
};

const getAllOrders = async () => {
  return await orderModel.getAllOrders();
};

const getOrderById = async (id) => {
  return await orderModel.getOrderById(id);
};

const deleteOrderById = async (id) => {
  return await orderModel.deleteOrderById(id);
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  deleteOrderById,
};

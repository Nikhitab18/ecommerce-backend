const productModel = require("../models/product.model");

const createProduct = async (productData) => {
  if (!productData.name) {
    throw new Error("Name is required");
  }
  if (productData.price === undefined || productData.price === null) {
    throw new Error("Price is required");
  }
  if (typeof productData.price !== "number" || productData.price < 0) {
    throw new Error("Price must be a positive number");
  }
  if (!productData.category) {
    throw new Error("Category is required");
  }
  if (productData.stock === undefined || productData.stock === null) {
    throw new Error("Stock is required");
  }
  if (typeof productData.stock !== "number" || productData.stock < 0) {
    throw new Error("Stock must be a non-negative number");
  }
  if (!productData.description) {
    throw new Error("Description is required");
  }

  return await productModel.createProduct(productData);
};

const getAllProducts = async () => {
  return await productModel.getAllProducts();
};

const getProductById = async (id) => {
  return await productModel.getProductById(id);
};

const updateProductById = async (id, productData) => {
  return await productModel.updateProductById(id, productData);
};

const deleteProductById = async (id) => {
  return await productModel.deleteProductById(id);
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProductById,
  deleteProductById,
};

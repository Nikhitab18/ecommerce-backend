const express = require("express");
const router = express.Router();
const productHandler = require("../handlers/product.handler");

router.post("/", productHandler.createProduct);
router.get("/", productHandler.getAllProducts);
router.get("/:id", productHandler.getProductById);
router.put("/:id", productHandler.updateProductById);
router.delete("/:id", productHandler.deleteProductById);

module.exports = router;

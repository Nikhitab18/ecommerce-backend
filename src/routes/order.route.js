const express = require("express");
const router = express.Router();
const orderHandler = require("../handlers/order.handler");

router.post("/", orderHandler.createOrder);
router.get("/", orderHandler.getAllOrders);
router.get("/:id", orderHandler.getOrderById);
router.delete("/:id", orderHandler.deleteOrderById);

module.exports = router;

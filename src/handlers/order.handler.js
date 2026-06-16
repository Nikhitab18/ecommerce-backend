const orderService = require("../services/order.service");

const createOrder = async (req, res) => {
    try {
        const result = await orderService.createOrder(req.body);
        res.status(201).json(result);
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const getAllOrders = async (req, res) => {
    try {
        const result = await orderService.getAllOrders();
        res.status(200).json(result);
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getOrderById = async (req, res) => {
    try {
        const result = await orderService.getOrderById(req.params.id);
        res.status(200).json(result);
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteOrderById = async (req, res) => {
    try {
        const result = await orderService.deleteOrderById(req.params.id);
        res.status(200).json(result);
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createOrder,
    getAllOrders,
    getOrderById,
    deleteOrderById
};

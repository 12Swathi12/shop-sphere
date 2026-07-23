const express = require('express');
const router = express.Router();
const {
    createOrder,
    createOrders,
    getOrders,
    updateOrders,
    deleteOrders,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, createOrder)
    .get(protect, getOrders)
    .put(protect, admin, updateOrders)
    .delete(protect, admin, deleteOrders); // Dangerous delete, restricting to admin

router.route('/bulk').post(protect, createOrders);

module.exports = router;

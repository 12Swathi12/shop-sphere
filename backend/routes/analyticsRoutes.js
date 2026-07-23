const express = require('express');
const router = express.Router();
const {
    getTotalRevenue,
    getMonthlySales,
    getTopCustomers,
} = require('../controllers/analyticsController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/revenue', protect, admin, getTotalRevenue);
router.get('/monthly-sales', protect, admin, getMonthlySales);
router.get('/top-customers', protect, admin, getTopCustomers);

module.exports = router;

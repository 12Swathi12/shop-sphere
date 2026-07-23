const Order = require('../models/Order');

// @desc    Get Total Revenue (Sum of amount where status = completed)
// @route   GET /api/analytics/revenue
// @access  Private/Admin
const getTotalRevenue = async (req, res) => {
    try {
        const revenue = await Order.aggregate([
            {
                $match: { status: 'completed' },
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: '$amount' },
                },
            },
        ]);

        res.json(revenue[0] || { totalRevenue: 0 });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching revenue' });
    }
};

// @desc    Get Monthly Sales Report
// @route   GET /api/analytics/monthly-sales
// @access  Private/Admin
const getMonthlySales = async (req, res) => {
    try {
        const sales = await Order.aggregate([
            {
                $match: { status: 'completed' },
            },
            {
                $group: {
                    _id: {
                        month: { $month: '$createdAt' },
                        year: { $year: '$createdAt' },
                    },
                    totalSales: { $sum: '$amount' },
                },
            },
            { $sort: { '_id.year': 1, '_id.month': 1 } }
        ]);

        res.json(sales);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching monthly sales' });
    }
};

// @desc    Get Top 5 Customers
// @route   GET /api/analytics/top-customers
// @access  Private/Admin
const getTopCustomers = async (req, res) => {
    try {
        const customers = await Order.aggregate([
            {
                $group: {
                    _id: '$userId',
                    totalSpending: { $sum: '$amount' },
                    orderCount: { $sum: 1 },
                },
            },
            {
                $lookup: {
                    from: 'users',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'user',
                },
            },
            {
                $unwind: '$user',
            },
            {
                $project: {
                    _id: 1,
                    totalSpending: 1,
                    orderCount: 1,
                    name: '$user.name',
                    email: '$user.email',
                },
            },
            {
                $sort: { totalSpending: -1 },
            },
            {
                $limit: 5,
            },
        ]);

        res.json(customers);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching top customers' });
    }
};

module.exports = {
    getTotalRevenue,
    getMonthlySales,
    getTopCustomers,
};

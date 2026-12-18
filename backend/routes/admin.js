const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { getDashboardStats, getCustomers } = require('../controllers/adminController');

router.get('/dashboard', protect, admin, getDashboardStats);
router.get('/customers', protect, admin, getCustomers);

module.exports = router;

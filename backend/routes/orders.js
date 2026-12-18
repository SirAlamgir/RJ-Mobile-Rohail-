const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { create, getMyOrders, getById, trackOrder, getAll, updateStatus } = require('../controllers/orderController');

router.post('/', protect, create);
router.get('/my', protect, getMyOrders);
router.get('/track/:orderNumber', trackOrder);
router.get('/:id', protect, getById);

// Admin
router.get('/', protect, admin, getAll);
router.put('/:id/status', protect, admin, updateStatus);

module.exports = router;

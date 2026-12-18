const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { create, getByProduct, getAll, approve, remove } = require('../controllers/reviewController');

router.post('/', protect, create);
router.get('/product/:productId', getByProduct);

// Admin
router.get('/', protect, admin, getAll);
router.put('/:id/approve', protect, admin, approve);
router.delete('/:id', protect, admin, remove);

module.exports = router;

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { get, add, remove } = require('../controllers/wishlistController');

router.get('/', protect, get);
router.post('/:productId', protect, add);
router.delete('/:productId', protect, remove);

module.exports = router;

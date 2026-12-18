const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const {
  getAll, getById, create, update, remove,
  getFeatured, getBestsellers, getLatest, getDeals, getRelated,
} = require('../controllers/productController');

// Public routes (order matters - specific routes before params)
router.get('/featured', getFeatured);
router.get('/bestsellers', getBestsellers);
router.get('/latest', getLatest);
router.get('/deals', getDeals);
router.get('/', getAll);
router.get('/:idOrSlug', getById);
router.get('/:id/related', getRelated);

// Admin routes
router.post('/', protect, admin, create);
router.put('/:id', protect, admin, update);
router.delete('/:id', protect, admin, remove);

module.exports = router;

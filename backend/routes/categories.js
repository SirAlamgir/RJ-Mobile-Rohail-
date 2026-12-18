const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const {
  getAll,
  getBySlug,
  getCategoryProducts,
  create,
  update,
  remove,
} = require('../controllers/categoryController');

router.get('/', getAll);
router.get('/:slug', getBySlug);
router.get('/:slug/products', getCategoryProducts);

// Admin routes
router.post('/', protect, admin, create);
router.put('/:id', protect, admin, update);
router.delete('/:id', protect, admin, remove);

module.exports = router;

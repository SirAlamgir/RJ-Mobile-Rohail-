const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { getAll, getBySlug, getBrandProducts, create, update, remove } = require('../controllers/brandController');

router.get('/', getAll);
router.get('/:slug', getBySlug);
router.get('/:slug/products', getBrandProducts);

router.post('/', protect, admin, create);
router.put('/:id', protect, admin, update);
router.delete('/:id', protect, admin, remove);

module.exports = router;

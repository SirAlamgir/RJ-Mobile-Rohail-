const Brand = require('../models/Brand');
const Product = require('../models/Product');

// @desc Get all brands
// @route GET /api/brands
exports.getAll = async (req, res, next) => {
  try {
    const brands = await Brand.find({ isActive: true }).sort('name');
    res.json({ success: true, brands });
  } catch (error) {
    next(error);
  }
};

// @desc Get brand by slug
// @route GET /api/brands/:slug
exports.getBySlug = async (req, res, next) => {
  try {
    const brand = await Brand.findOne({ slug: req.params.slug });
    if (!brand) {
      return res.status(404).json({ success: false, message: 'Brand not found' });
    }
    res.json({ success: true, brand });
  } catch (error) {
    next(error);
  }
};

// @desc Get brand products
// @route GET /api/brands/:slug/products
exports.getBrandProducts = async (req, res, next) => {
  try {
    const brand = await Brand.findOne({ slug: req.params.slug });
    if (!brand) {
      return res.status(404).json({ success: false, message: 'Brand not found' });
    }

    const { page = 1, limit = 12, sort = '-createdAt' } = req.query;
    const total = await Product.countDocuments({ brand: brand._id, isActive: true });
    const products = await Product.find({ brand: brand._id, isActive: true })
      .populate('brand', 'name slug logo')
      .sort(sort)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    res.json({
      success: true,
      brand,
      count: products.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      products,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Create brand (admin)
// @route POST /api/brands
exports.create = async (req, res, next) => {
  try {
    const brand = await Brand.create(req.body);
    res.status(201).json({ success: true, brand });
  } catch (error) {
    next(error);
  }
};

// @desc Update brand (admin)
// @route PUT /api/brands/:id
exports.update = async (req, res, next) => {
  try {
    const brand = await Brand.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!brand) return res.status(404).json({ success: false, message: 'Brand not found' });
    res.json({ success: true, brand });
  } catch (error) {
    next(error);
  }
};

// @desc Delete brand (admin)
// @route DELETE /api/brands/:id
exports.remove = async (req, res, next) => {
  try {
    const brand = await Brand.findByIdAndDelete(req.params.id);
    if (!brand) return res.status(404).json({ success: false, message: 'Brand not found' });
    res.json({ success: true, message: 'Brand deleted' });
  } catch (error) {
    next(error);
  }
};

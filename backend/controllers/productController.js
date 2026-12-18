const mongoose = require('mongoose');
const Product = require('../models/Product');
const Brand = require('../models/Brand');
const Category = require('../models/Category');

// @desc Get all products with filters, sorting, pagination, search
// @route GET /api/products
exports.getAll = async (req, res, next) => {
  try {
    const {
      page = 1, limit = 12, sort = '-createdAt', search, brand, category,
      minPrice, maxPrice, rating, featured, bestseller, newArrival, deal, inStock,
    } = req.query;

    const query = { isActive: true };

    // Search
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }

    // Brand Filter (handles ObjectId or slug/name gracefully)
    if (brand) {
      if (typeof brand === 'string' && brand.match(/^[0-9a-fA-F]{24}$/)) {
        query.brand = brand;
      } else {
        const foundBrand = await Brand.findOne({
          $or: [{ slug: String(brand).toLowerCase() }, { name: new RegExp('^' + brand + '$', 'i') }],
        });
        if (foundBrand) {
          query.brand = foundBrand._id;
        } else {
          query.brand = new mongoose.Types.ObjectId();
        }
      }
    }

    // Category Filter (handles ObjectId or slug/name gracefully)
    if (category) {
      if (typeof category === 'string' && category.match(/^[0-9a-fA-F]{24}$/)) {
        query.category = category;
      } else {
        const foundCategory = await Category.findOne({
          $or: [{ slug: String(category).toLowerCase() }, { name: new RegExp('^' + category + '$', 'i') }],
        });
        if (foundCategory) {
          query.category = foundCategory._id;
        } else {
          query.category = new mongoose.Types.ObjectId();
        }
      }
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (rating) query.rating = { $gte: Number(rating) };
    if (featured === 'true') query.isFeatured = true;
    if (bestseller === 'true') query.isBestseller = true;
    if (newArrival === 'true') query.isNewArrival = true;
    if (deal === 'true') query.isDeal = true;
    if (inStock === 'true') query.stock = { $gt: 0 };

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate('brand', 'name slug logo')
      .sort(sort)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    res.json({
      success: true,
      count: products.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      products,
      data: products,
      results: products,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Get single product by ID or slug
// @route GET /api/products/:idOrSlug
exports.getById = async (req, res, next) => {
  try {
    let product;
    if (req.params.idOrSlug.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(req.params.idOrSlug).populate('brand', 'name slug logo');
    } else {
      product = await Product.findOne({ slug: req.params.idOrSlug }).populate('brand', 'name slug logo');
    }

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

// @desc Create product (admin)
// @route POST /api/products
exports.create = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

// @desc Update product (admin)
// @route PUT /api/products/:id
exports.update = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

// @desc Delete product (admin)
// @route DELETE /api/products/:id
exports.remove = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc Get featured products
// @route GET /api/products/featured
exports.getFeatured = async (req, res, next) => {
  try {
    const products = await Product.find({ isFeatured: true, isActive: true })
      .populate('brand', 'name slug logo')
      .limit(8);
    res.json({ success: true, products });
  } catch (error) {
    next(error);
  }
};

// @desc Get bestsellers
// @route GET /api/products/bestsellers
exports.getBestsellers = async (req, res, next) => {
  try {
    const products = await Product.find({ isBestseller: true, isActive: true })
      .populate('brand', 'name slug logo')
      .limit(8);
    res.json({ success: true, products });
  } catch (error) {
    next(error);
  }
};

// @desc Get latest products
// @route GET /api/products/latest
exports.getLatest = async (req, res, next) => {
  try {
    const products = await Product.find({ isActive: true })
      .populate('brand', 'name slug logo')
      .sort('-createdAt')
      .limit(8);
    res.json({ success: true, products });
  } catch (error) {
    next(error);
  }
};

// @desc Get deals
// @route GET /api/products/deals
exports.getDeals = async (req, res, next) => {
  try {
    const products = await Product.find({ isDeal: true, isActive: true, discountPrice: { $gt: 0 } })
      .populate('brand', 'name slug logo')
      .limit(12);
    res.json({ success: true, products });
  } catch (error) {
    next(error);
  }
};

// @desc Get related products
// @route GET /api/products/:id/related
exports.getRelated = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const related = await Product.find({
      _id: { $ne: product._id },
      brand: product.brand,
      isActive: true,
    })
      .populate('brand', 'name slug logo')
      .limit(4);

    res.json({ success: true, products: related });
  } catch (error) {
    next(error);
  }
};

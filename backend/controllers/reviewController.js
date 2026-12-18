const Review = require('../models/Review');

// @desc Create review
// @route POST /api/reviews
exports.create = async (req, res, next) => {
  try {
    const { product, rating, title, comment } = req.body;

    // Check if user already reviewed this product
    const existing = await Review.findOne({ user: req.user._id, product });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You already reviewed this product' });
    }

    const review = await Review.create({
      user: req.user._id,
      product,
      rating,
      title,
      comment,
    });

    await review.populate('user', 'name avatar');
    res.status(201).json({ success: true, review });
  } catch (error) {
    next(error);
  }
};

// @desc Get reviews for a product
// @route GET /api/reviews/product/:productId
exports.getByProduct = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const query = { product: req.params.productId, isApproved: true };

    const total = await Review.countDocuments(query);
    const reviews = await Review.find(query)
      .populate('user', 'name avatar')
      .sort('-createdAt')
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    res.json({
      success: true,
      count: reviews.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      reviews,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Get all reviews (admin)
// @route GET /api/reviews
exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, approved } = req.query;
    const query = {};
    if (approved !== undefined) query.isApproved = approved === 'true';

    const total = await Review.countDocuments(query);
    const reviews = await Review.find(query)
      .populate('user', 'name email')
      .populate('product', 'name slug')
      .sort('-createdAt')
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    res.json({
      success: true,
      count: reviews.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      reviews,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Approve/reject review (admin)
// @route PUT /api/reviews/:id/approve
exports.approve = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { isApproved: req.body.isApproved },
      { new: true }
    );
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
    await Review.calcAverageRating(review.product);
    res.json({ success: true, review });
  } catch (error) {
    next(error);
  }
};

// @desc Delete review (admin)
// @route DELETE /api/reviews/:id
exports.remove = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
    res.json({ success: true, message: 'Review deleted' });
  } catch (error) {
    next(error);
  }
};

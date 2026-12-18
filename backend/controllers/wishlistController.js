const Wishlist = require('../models/Wishlist');

// @desc Get user wishlist
// @route GET /api/wishlist
exports.get = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id }).populate({
      path: 'products',
      select: 'name slug images price discountPrice rating brand stock',
      populate: { path: 'brand', select: 'name slug' },
    });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, products: [] });
    }

    res.json({ success: true, wishlist });
  } catch (error) {
    next(error);
  }
};

// @desc Add product to wishlist
// @route POST /api/wishlist/:productId
exports.add = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, products: [] });
    }

    if (wishlist.products.includes(req.params.productId)) {
      return res.status(400).json({ success: false, message: 'Already in wishlist' });
    }

    wishlist.products.push(req.params.productId);
    await wishlist.save();

    await wishlist.populate({
      path: 'products',
      select: 'name slug images price discountPrice rating brand stock',
      populate: { path: 'brand', select: 'name slug' },
    });

    res.json({ success: true, wishlist });
  } catch (error) {
    next(error);
  }
};

// @desc Remove product from wishlist
// @route DELETE /api/wishlist/:productId
exports.remove = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      return res.status(404).json({ success: false, message: 'Wishlist not found' });
    }

    wishlist.products = wishlist.products.filter(
      (id) => id.toString() !== req.params.productId
    );
    await wishlist.save();

    await wishlist.populate({
      path: 'products',
      select: 'name slug images price discountPrice rating brand stock',
      populate: { path: 'brand', select: 'name slug' },
    });

    res.json({ success: true, wishlist });
  } catch (error) {
    next(error);
  }
};

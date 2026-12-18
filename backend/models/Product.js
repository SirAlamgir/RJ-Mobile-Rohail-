const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Product name is required'], trim: true },
    slug: { type: String, unique: true, lowercase: true },
    brand: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand', required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    description: { type: String, default: '' },
    shortDescription: { type: String, default: '' },
    images: [{ type: String }],
    price: { type: Number, required: [true, 'Price is required'], min: 0 },
    discountPrice: { type: Number, default: 0, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    sku: { type: String, default: '' },
    colors: [{ name: String, hex: String }],
    specs: {
      display: { size: String, type: { type: String }, resolution: String, refreshRate: String },
      processor: { chipset: String, cpu: String, gpu: String },
      memory: { ram: String, storage: String, expandable: String },
      camera: {
        main: String,
        ultrawide: String,
        macro: String,
        front: String,
        video: String,
      },
      battery: { capacity: String, charging: String, wireless: String },
      os: String,
      connectivity: { network: String, wifi: String, bluetooth: String, nfc: String, usb: String },
      dimensions: { height: String, width: String, thickness: String, weight: String },
      sensors: String,
      simType: String,
      waterResistance: String,
    },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    numReviews: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isBestseller: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    isDeal: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    tags: [String],
  },
  { timestamps: true }
);

// Auto-generate slug from name
productSchema.pre('save', function () {
  if (this.isModified('name')) {
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
});

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function () {
  if (this.discountPrice && this.discountPrice < this.price) {
    return Math.round(((this.price - this.discountPrice) / this.price) * 100);
  }
  return 0;
});

productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

// Text index for search
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Product', productSchema);

const mongoose = require('mongoose');
const {
  SERVICE_CATEGORIES
} = require('../utils/constants');
const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    trim: true,
    minlength: [3, 'Service name must be at least 3 characters'],
    maxlength: [100, 'Service name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [10, 'Description must be at least 10 characters'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  duration: {
    type: Number,
    required: [true, 'Duration is required'],
    min: [5, 'Duration must be at least 5 minutes'],
    max: [1440, 'Duration cannot exceed 24 hours']
  },
  category: {
    type: String,
    enum: {
      values: SERVICE_CATEGORIES,
      message: '{VALUE} is not a valid category'
    },
    default: 'Other'
  },
  imageUrl: {
    type: String,
    trim: true,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});
serviceSchema.index({
  isActive: 1,
  category: 1
});
serviceSchema.set('toJSON', {
  transform(doc, ret) {
    delete ret.__v;
    return ret;
  }
});
module.exports = mongoose.model('Service', serviceSchema);

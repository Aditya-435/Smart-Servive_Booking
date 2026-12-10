const mongoose = require('mongoose');
const {
  BOOKING_STATUS,
  TIME_SLOTS
} = require('../utils/constants');
const statusEntrySchema = new mongoose.Schema({
  status: {
    type: String,
    enum: Object.values(BOOKING_STATUS),
    required: true
  },
  changedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  note: {
    type: String,
    trim: true,
    maxlength: 300
  },
  changedAt: {
    type: Date,
    default: Date.now
  }
}, {
  _id: false
});
const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Booking must belong to a user'],
    index: true
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: [true, 'Booking must reference a service'],
    index: true
  },
  serviceSnapshot: {
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    duration: {
      type: Number,
      required: true
    },
    category: {
      type: String
    }
  },
  bookingDate: {
    type: Date,
    required: [true, 'Booking date is required']
  },
  timeSlot: {
    type: String,
    required: [true, 'Time slot is required'],
    enum: {
      values: TIME_SLOTS,
      message: '{VALUE} is not a valid time slot'
    }
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [500, 'Notes cannot exceed 500 characters'],
    default: ''
  },
  status: {
    type: String,
    enum: Object.values(BOOKING_STATUS),
    default: BOOKING_STATUS.PENDING,
    index: true
  },
  statusHistory: [statusEntrySchema]
}, {
  timestamps: true
});
bookingSchema.index({
  service: 1,
  bookingDate: 1,
  timeSlot: 1,
  status: 1
});
bookingSchema.set('toJSON', {
  transform(doc, ret) {
    delete ret.__v;
    return ret;
  }
});
module.exports = mongoose.model('Booking', bookingSchema);

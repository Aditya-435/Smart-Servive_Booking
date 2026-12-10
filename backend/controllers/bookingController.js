const Booking = require('../models/Booking');
const Service = require('../models/Service');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const {
  ROLES,
  BOOKING_STATUS,
  STATUS_TRANSITIONS,
  ACTIVE_STATUSES,
  TIME_SLOTS
} = require('../utils/constants');
const {
  dateKeyToUTC,
  isSlotInPast
} = require('../utils/dateUtils');
const SERVICE_FIELDS = 'name category imageUrl price duration isActive';
const USER_FIELDS = 'name email';
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const findAccessibleBooking = async (id, user) => {
  const booking = await Booking.findById(id).populate('service', SERVICE_FIELDS).populate('user', USER_FIELDS).populate('statusHistory.changedBy', 'name role');
  if (!booking) throw new AppError('Booking not found', 404);
  const isOwner = booking.user && booking.user._id.equals(user._id);
  if (!isOwner && user.role !== ROLES.ADMIN) {
    throw new AppError('You do not have access to this booking', 403);
  }
  return booking;
};
const getAvailability = asyncHandler(async (req, res) => {
  const {
    service,
    date
  } = req.query;
  const taken = await Booking.find({
    service,
    bookingDate: dateKeyToUTC(date),
    status: {
      $in: ACTIVE_STATUSES
    }
  }).distinct('timeSlot');
  const slots = TIME_SLOTS.map(slot => {
    const past = isSlotInPast(date, slot);
    const booked = taken.includes(slot);
    return {
      slot,
      available: !past && !booked,
      reason: past ? 'past' : booked ? 'booked' : null
    };
  });
  res.json({
    success: true,
    data: {
      date,
      slots
    }
  });
});
const createBooking = asyncHandler(async (req, res) => {
  const {
    service: serviceId,
    bookingDate,
    timeSlot,
    notes
  } = req.body;
  const service = await Service.findById(serviceId);
  if (!service || !service.isActive) {
    throw new AppError('This service is not available for booking', 404);
  }
  if (isSlotInPast(bookingDate, timeSlot)) {
    throw new AppError('This time slot has already passed. Please choose a later slot.', 400);
  }
  const date = dateKeyToUTC(bookingDate);
  const clash = await Booking.exists({
    service: service._id,
    bookingDate: date,
    timeSlot,
    status: {
      $in: ACTIVE_STATUSES
    }
  });
  if (clash) {
    throw new AppError('Sorry, this slot was just booked. Please pick another time.', 409);
  }
  const booking = await Booking.create({
    user: req.user._id,
    service: service._id,
    serviceSnapshot: {
      name: service.name,
      price: service.price,
      duration: service.duration,
      category: service.category
    },
    bookingDate: date,
    timeSlot,
    notes: notes || '',
    statusHistory: [{
      status: BOOKING_STATUS.PENDING,
      changedBy: req.user._id,
      note: 'Booking requested'
    }]
  });
  await booking.populate('service', SERVICE_FIELDS);
  res.status(201).json({
    success: true,
    message: 'Booking request submitted! We will confirm it shortly.',
    data: booking
  });
});
const getMyBookings = asyncHandler(async (req, res) => {
  const filter = {
    user: req.user._id
  };
  if (req.query.status && req.query.status !== 'All') filter.status = req.query.status;
  const bookings = await Booking.find(filter).populate('service', SERVICE_FIELDS).sort({
    bookingDate: -1,
    createdAt: -1
  });
  res.json({
    success: true,
    count: bookings.length,
    data: bookings
  });
});
const getBookingById = asyncHandler(async (req, res) => {
  const booking = await findAccessibleBooking(req.params.id, req.user);
  res.json({
    success: true,
    data: booking
  });
});
const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) throw new AppError('Booking not found', 404);
  if (!booking.user.equals(req.user._id)) {
    throw new AppError('You can only cancel your own bookings', 403);
  }
  if (booking.status !== BOOKING_STATUS.PENDING) {
    throw new AppError(`Only pending bookings can be cancelled. This booking is ${booking.status}.`, 400);
  }
  booking.status = BOOKING_STATUS.CANCELLED;
  booking.statusHistory.push({
    status: BOOKING_STATUS.CANCELLED,
    changedBy: req.user._id,
    note: 'Cancelled by customer'
  });
  await booking.save();
  await booking.populate('service', SERVICE_FIELDS);
  res.json({
    success: true,
    message: 'Booking cancelled',
    data: booking
  });
});
const getAllBookings = asyncHandler(async (req, res) => {
  const {
    status,
    search
  } = req.query;
  const page = req.query.page || 1;
  const limit = req.query.limit || 20;
  const filter = {};
  if (status && status !== 'All') filter.status = status;
  if (search && search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), 'i');
    const [userIds, serviceIds] = await Promise.all([User.find({
      $or: [{
        name: regex
      }, {
        email: regex
      }]
    }).distinct('_id'), Service.find({
      name: regex
    }).distinct('_id')]);
    filter.$or = [{
      user: {
        $in: userIds
      }
    }, {
      service: {
        $in: serviceIds
      }
    }, {
      'serviceSnapshot.name': regex
    }];
  }
  const countFilter = {
    ...filter
  };
  delete countFilter.status;
  const [bookings, total, statusCounts] = await Promise.all([Booking.find(filter).populate('service', SERVICE_FIELDS).populate('user', USER_FIELDS).sort({
    createdAt: -1
  }).skip((page - 1) * limit).limit(limit), Booking.countDocuments(filter), Booking.aggregate([{
    $match: countFilter
  }, {
    $group: {
      _id: '$status',
      count: {
        $sum: 1
      }
    }
  }])]);
  const counts = Object.values(BOOKING_STATUS).reduce((acc, s) => ({
    ...acc,
    [s]: 0
  }), {});
  statusCounts.forEach(({
    _id,
    count
  }) => {
    counts[_id] = count;
  });
  counts.All = Object.values(counts).reduce((a, b) => a + b, 0);
  res.json({
    success: true,
    count: bookings.length,
    pagination: {
      page,
      limit,
      total,
      pages: Math.max(1, Math.ceil(total / limit))
    },
    counts,
    data: bookings
  });
});
const updateBookingStatus = asyncHandler(async (req, res) => {
  const {
    status,
    note
  } = req.body;
  const booking = await Booking.findById(req.params.id);
  if (!booking) throw new AppError('Booking not found', 404);
  if (booking.status === status) {
    throw new AppError(`Booking is already ${status}`, 400);
  }
  const allowed = STATUS_TRANSITIONS[booking.status] || [];
  if (!allowed.includes(status)) {
    throw new AppError(`Cannot change a ${booking.status} booking to ${status}.${allowed.length ? ` Allowed: ${allowed.join(', ')}.` : ' This is a final state.'}`, 400);
  }
  if (ACTIVE_STATUSES.includes(status) && !ACTIVE_STATUSES.includes(booking.status)) {
    const clash = await Booking.exists({
      _id: {
        $ne: booking._id
      },
      service: booking.service,
      bookingDate: booking.bookingDate,
      timeSlot: booking.timeSlot,
      status: {
        $in: ACTIVE_STATUSES
      }
    });
    if (clash) throw new AppError('Another active booking already holds this slot', 409);
  }
  booking.status = status;
  booking.statusHistory.push({
    status,
    changedBy: req.user._id,
    note: note || `Marked ${status} by admin`
  });
  await booking.save();
  const populated = await findAccessibleBooking(booking._id, req.user);
  res.json({
    success: true,
    message: `Booking marked as ${status}`,
    data: populated
  });
});
module.exports = {
  getAvailability,
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  getAllBookings,
  updateBookingStatus
};

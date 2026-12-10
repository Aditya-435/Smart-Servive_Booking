const Service = require('../models/Service');
const Booking = require('../models/Booking');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const {
  ROLES,
  BOOKING_STATUS
} = require('../utils/constants');
const getStats = asyncHandler(async (req, res) => {
  const [totalServices, activeServices, totalCustomers, statusAgg, revenueAgg, topServices, recentBookings] = await Promise.all([Service.countDocuments(), Service.countDocuments({
    isActive: true
  }), User.countDocuments({
    role: ROLES.CUSTOMER
  }), Booking.aggregate([{
    $group: {
      _id: '$status',
      count: {
        $sum: 1
      }
    }
  }]), Booking.aggregate([{
    $match: {
      status: BOOKING_STATUS.COMPLETED
    }
  }, {
    $group: {
      _id: null,
      total: {
        $sum: '$serviceSnapshot.price'
      }
    }
  }]), Booking.aggregate([{
    $group: {
      _id: '$service',
      name: {
        $last: '$serviceSnapshot.name'
      },
      bookings: {
        $sum: 1
      }
    }
  }, {
    $sort: {
      bookings: -1
    }
  }, {
    $limit: 5
  }]), Booking.find().populate('service', 'name imageUrl category').populate('user', 'name email').sort({
    createdAt: -1
  }).limit(6)]);
  const byStatus = Object.values(BOOKING_STATUS).reduce((acc, s) => ({
    ...acc,
    [s]: 0
  }), {});
  statusAgg.forEach(({
    _id,
    count
  }) => {
    byStatus[_id] = count;
  });
  const totalBookings = Object.values(byStatus).reduce((a, b) => a + b, 0);
  res.json({
    success: true,
    data: {
      totalServices,
      activeServices,
      totalCustomers,
      totalBookings,
      pendingBookings: byStatus.Pending,
      confirmedBookings: byStatus.Confirmed,
      completedBookings: byStatus.Completed,
      cancelledBookings: byStatus.Cancelled,
      revenue: revenueAgg[0]?.total || 0,
      topServices,
      recentBookings
    }
  });
});
module.exports = {
  getStats
};

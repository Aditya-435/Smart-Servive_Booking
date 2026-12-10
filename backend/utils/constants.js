const ROLES = Object.freeze({
  CUSTOMER: 'customer',
  ADMIN: 'admin'
});
const BOOKING_STATUS = Object.freeze({
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
});
const STATUS_TRANSITIONS = Object.freeze({
  Pending: ['Confirmed', 'Cancelled'],
  Confirmed: ['Completed', 'Cancelled', 'Pending'],
  Completed: [],
  Cancelled: []
});
const ACTIVE_STATUSES = [BOOKING_STATUS.PENDING, BOOKING_STATUS.CONFIRMED];
const TIME_SLOTS = Object.freeze(['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM']);
const SERVICE_CATEGORIES = Object.freeze(['Cleaning', 'Repairs', 'Beauty & Spa', 'Wellness', 'Home Improvement', 'Tech Support', 'Automotive', 'Other']);
const MAX_BOOKING_DAYS_AHEAD = 60;
module.exports = {
  ROLES,
  BOOKING_STATUS,
  STATUS_TRANSITIONS,
  ACTIVE_STATUSES,
  TIME_SLOTS,
  SERVICE_CATEGORIES,
  MAX_BOOKING_DAYS_AHEAD
};

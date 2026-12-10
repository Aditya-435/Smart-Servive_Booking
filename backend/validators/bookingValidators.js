const {
  body,
  param,
  query
} = require('express-validator');
const {
  BOOKING_STATUS,
  TIME_SLOTS,
  MAX_BOOKING_DAYS_AHEAD
} = require('../utils/constants');
const {
  todayKey,
  addDaysToKey
} = require('../utils/dateUtils');
const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/;
const idParam = [param('id').isMongoId().withMessage('Invalid booking id')];
const bookingDateRule = chain => chain.trim().notEmpty().withMessage('Booking date is required').matches(DATE_KEY).withMessage('Booking date must be in YYYY-MM-DD format').isISO8601({
  strict: true
}).withMessage('Booking date is not a valid date');
const createBookingRules = [body('service').isMongoId().withMessage('Please select a valid service'), bookingDateRule(body('bookingDate')).custom(value => {
  if (value < todayKey()) throw new Error('Booking date cannot be in the past');
  if (value > addDaysToKey(todayKey(), MAX_BOOKING_DAYS_AHEAD)) {
    throw new Error(`Bookings can be made up to ${MAX_BOOKING_DAYS_AHEAD} days ahead`);
  }
  return true;
}), body('timeSlot').notEmpty().withMessage('Please choose a time slot').isIn(TIME_SLOTS).withMessage('Please choose a valid time slot'), body('notes').optional().trim().isLength({
  max: 500
}).withMessage('Notes cannot exceed 500 characters')];
const availabilityRules = [query('service').isMongoId().withMessage('Invalid service id'), bookingDateRule(query('date'))];
const updateStatusRules = [...idParam, body('status').notEmpty().withMessage('Status is required').isIn(Object.values(BOOKING_STATUS)).withMessage(`Status must be one of: ${Object.values(BOOKING_STATUS).join(', ')}`), body('note').optional().trim().isLength({
  max: 300
}).withMessage('Note cannot exceed 300 characters')];
const listQueryRules = [query('status').optional().isIn([...Object.values(BOOKING_STATUS), 'All']).withMessage('Invalid status filter'), query('page').optional().isInt({
  min: 1
}).withMessage('page must be a positive integer').toInt(), query('limit').optional().isInt({
  min: 1,
  max: 100
}).withMessage('limit must be 1-100').toInt()];
module.exports = {
  idParam,
  createBookingRules,
  availabilityRules,
  updateStatusRules,
  listQueryRules
};

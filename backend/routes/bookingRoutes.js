const express = require('express');
const {
  getAvailability,
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  getAllBookings,
  updateBookingStatus
} = require('../controllers/bookingController');
const {
  protect
} = require('../middleware/auth');
const {
  adminOnly,
  customerOnly
} = require('../middleware/roleCheck');
const validate = require('../middleware/validate');
const {
  idParam,
  createBookingRules,
  availabilityRules,
  updateStatusRules,
  listQueryRules
} = require('../validators/bookingValidators');
const router = express.Router();
router.use(protect);
router.get('/availability', availabilityRules, validate, getAvailability);
router.get('/my', customerOnly, listQueryRules, validate, getMyBookings);
router.route('/').post(customerOnly, createBookingRules, validate, createBooking).get(adminOnly, listQueryRules, validate, getAllBookings);
router.get('/:id', idParam, validate, getBookingById);
router.patch('/:id/cancel', customerOnly, idParam, validate, cancelBooking);
router.patch('/:id/status', adminOnly, updateStatusRules, validate, updateBookingStatus);
module.exports = router;

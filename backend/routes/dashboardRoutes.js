const express = require('express');
const {
  getStats
} = require('../controllers/dashboardController');
const {
  protect
} = require('../middleware/auth');
const {
  adminOnly
} = require('../middleware/roleCheck');
const router = express.Router();
router.get('/stats', protect, adminOnly, getStats);
module.exports = router;

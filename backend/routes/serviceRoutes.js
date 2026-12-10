const express = require('express');
const {
  getServices,
  getCategories,
  getServiceById,
  createService,
  updateService,
  deleteService
} = require('../controllers/serviceController');
const {
  protect,
  optionalAuth
} = require('../middleware/auth');
const {
  adminOnly
} = require('../middleware/roleCheck');
const validate = require('../middleware/validate');
const {
  idParam,
  createServiceRules,
  updateServiceRules
} = require('../validators/serviceValidators');
const router = express.Router();
router.get('/', optionalAuth, getServices);
router.get('/categories', getCategories);
router.get('/:id', optionalAuth, idParam, validate, getServiceById);
router.post('/', protect, adminOnly, createServiceRules, validate, createService);
router.put('/:id', protect, adminOnly, updateServiceRules, validate, updateService);
router.delete('/:id', protect, adminOnly, idParam, validate, deleteService);
module.exports = router;

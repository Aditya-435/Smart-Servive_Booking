const {
  body,
  param
} = require('express-validator');
const {
  SERVICE_CATEGORIES
} = require('../utils/constants');
const idParam = [param('id').isMongoId().withMessage('Invalid service id')];
const serviceRules = (isUpdate = false) => {
  const field = name => isUpdate ? body(name).optional() : body(name);
  return [field('name').trim().notEmpty().withMessage('Service name is required').isLength({
    min: 3,
    max: 100
  }).withMessage('Service name must be 3-100 characters'), field('description').trim().notEmpty().withMessage('Description is required').isLength({
    min: 10,
    max: 1000
  }).withMessage('Description must be 10-1000 characters'), field('price').notEmpty().withMessage('Price is required').isFloat({
    min: 0,
    max: 1000000
  }).withMessage('Price must be a positive number').toFloat(), field('duration').notEmpty().withMessage('Duration is required').isInt({
    min: 5,
    max: 1440
  }).withMessage('Duration must be 5-1440 minutes').toInt(), body('category').optional().isIn(SERVICE_CATEGORIES).withMessage(`Category must be one of: ${SERVICE_CATEGORIES.join(', ')}`), body('imageUrl').optional({
    values: 'falsy'
  }).trim().isURL({
    protocols: ['http', 'https'],
    require_protocol: true
  }).withMessage('Image URL must be a valid http(s) URL'), body('isActive').optional().isBoolean().withMessage('isActive must be true or false').toBoolean()];
};
module.exports = {
  idParam,
  createServiceRules: serviceRules(false),
  updateServiceRules: [...idParam, ...serviceRules(true)]
};

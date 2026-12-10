const Service = require('../models/Service');
const Booking = require('../models/Booking');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const {
  ROLES,
  ACTIVE_STATUSES,
  SERVICE_CATEGORIES
} = require('../utils/constants');
const EDITABLE_FIELDS = ['name', 'description', 'price', 'duration', 'category', 'imageUrl', 'isActive'];
const pick = (source, fields) => fields.reduce((acc, key) => {
  if (source[key] !== undefined) acc[key] = source[key];
  return acc;
}, {});
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const SORTS = {
  newest: {
    createdAt: -1
  },
  price_asc: {
    price: 1
  },
  price_desc: {
    price: -1
  },
  duration: {
    duration: 1
  },
  name: {
    name: 1
  }
};
const isAdmin = req => req.user?.role === ROLES.ADMIN;
const getServices = asyncHandler(async (req, res) => {
  const {
    search,
    category,
    sort = 'newest',
    includeInactive
  } = req.query;
  const filter = {};
  if (!(isAdmin(req) && includeInactive === 'true')) filter.isActive = true;
  if (category && category !== 'All') filter.category = category;
  if (search && search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{
      name: regex
    }, {
      description: regex
    }, {
      category: regex
    }];
  }
  const services = await Service.find(filter).sort(SORTS[sort] || SORTS.newest);
  res.json({
    success: true,
    count: services.length,
    data: services
  });
});
const getCategories = asyncHandler(async (req, res) => {
  const inUse = await Service.distinct('category', {
    isActive: true
  });
  res.json({
    success: true,
    data: {
      all: SERVICE_CATEGORIES,
      inUse: SERVICE_CATEGORIES.filter(c => inUse.includes(c))
    }
  });
});
const getServiceById = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service || !service.isActive && !isAdmin(req)) {
    throw new AppError('Service not found', 404);
  }
  res.json({
    success: true,
    data: service
  });
});
const createService = asyncHandler(async (req, res) => {
  const service = await Service.create(pick(req.body, EDITABLE_FIELDS));
  res.status(201).json({
    success: true,
    message: 'Service created successfully',
    data: service
  });
});
const updateService = asyncHandler(async (req, res) => {
  const updates = pick(req.body, EDITABLE_FIELDS);
  if (!Object.keys(updates).length) throw new AppError('No valid fields to update', 400);
  const service = await Service.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true
  });
  if (!service) throw new AppError('Service not found', 404);
  res.json({
    success: true,
    message: 'Service updated successfully',
    data: service
  });
});
const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new AppError('Service not found', 404);
  const activeBookings = await Booking.countDocuments({
    service: service._id,
    status: {
      $in: ACTIVE_STATUSES
    }
  });
  if (activeBookings > 0) {
    throw new AppError(`This service has ${activeBookings} pending/confirmed booking(s). Complete or cancel them first, or deactivate the service instead.`, 409);
  }
  await service.deleteOne();
  res.json({
    success: true,
    message: 'Service deleted successfully',
    data: {
      _id: service._id
    }
  });
});
module.exports = {
  getServices,
  getCategories,
  getServiceById,
  createService,
  updateService,
  deleteService
};

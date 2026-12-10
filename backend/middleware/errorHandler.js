const AppError = require('../utils/AppError');
const notFound = (req, res, next) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let errors;
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  } else if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    message = `An account with this ${field} already exists.`;
  } else if (err.name === 'ValidationError') {
    statusCode = 422;
    errors = Object.values(err.errors).map(e => ({
      field: e.path,
      message: e.message
    }));
    message = errors[0]?.message || 'Validation failed';
  } else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid session. Please log in again.';
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Your session has expired. Please log in again.';
  } else if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Malformed JSON in request body.';
  } else if (message.includes('not allowed by CORS')) {
    statusCode = 403;
  }
  if (statusCode >= 500) {
    console.error(err);
    if (process.env.NODE_ENV === 'production') message = 'Something went wrong on our side.';
  }
  res.status(statusCode).json({
    success: false,
    message,
    ...(errors && {
      errors
    }),
    ...(process.env.NODE_ENV === 'development' && statusCode >= 500 && {
      stack: err.stack
    })
  });
};
module.exports = {
  notFound,
  errorHandler
};

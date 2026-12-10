const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');
const {
  ROLES
} = require('../utils/constants');
const sendAuthResponse = (res, statusCode, user, message) => {
  res.status(statusCode).json({
    success: true,
    message,
    data: {
      user,
      token: generateToken(user)
    }
  });
};
const register = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    password
  } = req.body;
  const exists = await User.exists({
    email
  });
  if (exists) throw new AppError('An account with this email already exists.', 409);
  const user = await User.create({
    name,
    email,
    password,
    role: ROLES.CUSTOMER
  });
  sendAuthResponse(res, 201, user, 'Account created successfully');
});
const login = asyncHandler(async (req, res) => {
  const {
    email,
    password
  } = req.body;
  const user = await User.findOne({
    email
  }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }
  sendAuthResponse(res, 200, user, `Welcome back, ${user.name.split(' ')[0]}!`);
});
const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      user: req.user
    }
  });
});
module.exports = {
  register,
  login,
  getMe
};

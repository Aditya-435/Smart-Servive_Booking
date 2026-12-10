
const path = require('path');
require('dotenv').config({
  path: path.join(__dirname, '..', '.env'),
});

const mongoose = require('mongoose');
const User = require('../models/User');
const { ROLES } = require('../utils/constants');

const createAdmin = async () => {
  const { MONGO_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!MONGO_URI || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error(
      'MONGO_URI, ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be configured in backend/.env'
    );
  }

  if (ADMIN_PASSWORD.length < 12) {
    throw new Error('Admin password must contain at least 12 characters.');
  }

  await mongoose.connect(MONGO_URI);

  const email = ADMIN_EMAIL.trim().toLowerCase();

  let admin = await User.findOne({ email });

  if (admin) {
    admin.name = ADMIN_NAME.trim();
    admin.password = ADMIN_PASSWORD;
    admin.role = ROLES.ADMIN;

    await admin.save();

    console.log('Existing account updated with admin credentials.');
  } else {
    admin = await User.create({
      name: ADMIN_NAME.trim(),
      email,
      password: ADMIN_PASSWORD,
      role: ROLES.ADMIN,
    });

    console.log('Admin account created successfully.');
  }

  console.log(`Admin email: ${admin.email}`);
};

createAdmin()
  .catch((error) => {
    console.error('Admin setup failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });

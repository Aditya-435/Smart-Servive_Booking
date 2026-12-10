const path = require('path');
require('dotenv').config({
  path: path.join(__dirname, '..', '.env')
});
const mongoose = require('mongoose');
const User = require('../models/User');
const Service = require('../models/Service');
const Booking = require('../models/Booking');
const {
  ROLES,
  BOOKING_STATUS
} = require('./constants');
const {
  todayKey,
  addDaysToKey,
  dateKeyToUTC
} = require('./dateUtils');
const img = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
const users = [{
  name: 'Riya Kapoor',
  email: 'riya@example.com',
  password: 'Riya@1234',
  role: ROLES.CUSTOMER
}];
const services = [{
  name: 'Deep Home Cleaning',
  description: 'A top-to-bottom clean of kitchen, bathrooms, bedrooms and living areas using eco-friendly products. Includes inside cabinets, appliances and window sills.',
  price: 2499,
  duration: 240,
  category: 'Cleaning',
  imageUrl: img('photo-1581578731548-c64695cc6952')
}, {
  name: 'AC Service & Gas Refill',
  description: 'Complete split/window AC servicing: filter and coil cleaning, gas pressure check, refill if required and a performance test so you stay cool all summer.',
  price: 1299,
  duration: 90,
  category: 'Repairs',
  imageUrl: img('photo-1621905251189-08b45d6a269e')
}, {
  name: 'Plumbing Repair Visit',
  description: 'A certified plumber fixes leaking taps, blocked drains, running toilets and pipe joints. Price covers the visit and first hour of labour.',
  price: 499,
  duration: 60,
  category: 'Repairs',
  imageUrl: img('photo-1607472586893-edb57bdc0e39')
}, {
  name: 'Salon Haircut & Styling',
  description: 'Professional haircut, wash and blow-dry styling at your doorstep by an experienced stylist. Suitable for all hair types.',
  price: 799,
  duration: 45,
  category: 'Beauty & Spa',
  imageUrl: img('photo-1560066984-138dadb4c035')
}, {
  name: 'Full Body Massage',
  description: 'A relaxing 60-minute aromatherapy massage by a certified therapist to relieve stress, muscle tension and improve circulation.',
  price: 1899,
  duration: 60,
  category: 'Wellness',
  imageUrl: img('photo-1544161515-4ab6ce6db874')
}, {
  name: 'Interior Wall Painting',
  description: 'Premium emulsion painting for one room up to 150 sq ft, including surface preparation, putty touch-ups, two coats and full post-work cleanup.',
  price: 5999,
  duration: 480,
  category: 'Home Improvement',
  imageUrl: img('photo-1589939705384-5185137a7f0f')
}, {
  name: 'Laptop & PC Tune-up',
  description: 'Virus removal, OS optimisation, software updates, thermal cleaning and a full hardware health check for laptops and desktops.',
  price: 999,
  duration: 120,
  category: 'Tech Support',
  imageUrl: img('photo-1517694712202-14dd9538aa97')
}, {
  name: 'Doorstep Car Wash',
  description: 'Exterior foam wash, interior vacuuming, dashboard polish and tyre shine, done at your parking spot with a waterless-friendly process.',
  price: 699,
  duration: 75,
  category: 'Automotive',
  imageUrl: img('photo-1607860108855-64acf2078ed9')
}, {
  name: 'Water Tank Cleaning',
  description: 'Professional overhead and underground water tank cleaning, including sludge removal, scrubbing, high-pressure washing and sanitization to ensure clean and safe water storage.',
  price: 1499,
  duration: 120,
  category: 'Cleaning',
  imageUrl: img('photo-1584622650111-993a426fbf0a')
}, {
  name: 'Pest Control Treatment',
  description: 'Comprehensive pest control service for homes and offices, including inspection and treatment for cockroaches, ants, termites and other common pests using professional-grade solutions.',
  price: 1299,
  duration: 90,
  category: 'Cleaning',
  imageUrl: img('photo-1635241161466-541f065683ba')
}];
const seed = async () => {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is not set. Create backend/.env first.');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log(`Connected to ${mongoose.connection.name}. Clearing collections...`);
  await Promise.all([Booking.deleteMany({}), Service.deleteMany({}), User.deleteMany({})]);
  const createdUsers = await User.create(users);
  const [customer] = createdUsers;
  const createdServices = await Service.insertMany(services);
  const today = todayKey();
  const snapshot = s => ({
    name: s.name,
    price: s.price,
    duration: s.duration,
    category: s.category
  });
  const booking = (user, service, dayOffset, timeSlot, status, notes = '') => {
    const history = [{
      status: BOOKING_STATUS.PENDING,
      changedBy: user._id,
      note: 'Booking requested'
    }];
    if (status === BOOKING_STATUS.COMPLETED) {
      history.push({
        status: BOOKING_STATUS.CONFIRMED,
        changedBy: customer._id,
        note: 'Booking confirmed'
      });
    }
    if (status !== BOOKING_STATUS.PENDING) {
      history.push({
        status,
        changedBy: customer._id,
        note: `Status changed to ${status}`
      });
    }
    return {
      user: user._id,
      service: service._id,
      serviceSnapshot: snapshot(service),
      bookingDate: dateKeyToUTC(addDaysToKey(today, dayOffset)),
      timeSlot,
      notes,
      status,
      statusHistory: history
    };
  };
  const [cleaning, ac, plumbing, haircut, massage, painting, laptop] = createdServices;
  await Booking.insertMany([booking(customer, cleaning, 3, '10:00 AM', BOOKING_STATUS.PENDING, 'Please bring a ladder for the ceiling fans.'), booking(customer, ac, 5, '02:00 PM', BOOKING_STATUS.CONFIRMED, 'Two split ACs in bedrooms.'), booking(customer, haircut, -6, '11:00 AM', BOOKING_STATUS.COMPLETED), booking(customer, laptop, -2, '04:00 PM', BOOKING_STATUS.CANCELLED), booking(customer, massage, 2, '06:00 PM', BOOKING_STATUS.PENDING), booking(customer, plumbing, 1, '09:00 AM', BOOKING_STATUS.CONFIRMED, 'Kitchen sink is leaking.'), booking(customer, painting, -10, '09:00 AM', BOOKING_STATUS.COMPLETED, 'Living room, light grey.')]);
  console.log('\nSeed complete:');
  console.log(`  ${createdUsers.length} users, ${createdServices.length} services, 7 bookings`);
  await mongoose.disconnect();
};
seed().catch(async err => {
  console.error('Seeding failed:', err.message);
  await mongoose.disconnect();
  process.exit(1);
});

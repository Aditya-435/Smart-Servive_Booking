require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const REQUIRED_ENV = ['MONGO_URI', 'JWT_SECRET'];
const missing = REQUIRED_ENV.filter(key => !process.env[key]);
if (missing.length) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`);
  console.error('Copy backend/.env.example to backend/.env and fill in the values.');
  process.exit(1);
}
const PORT = process.env.PORT || 5000;
const start = async () => {
  await connectDB();
  const server = app.listen(PORT, () => {
    console.log(`API running in ${process.env.NODE_ENV || 'development'} mode on http://localhost:${PORT}`);
  });
  process.on('unhandledRejection', err => {
    console.error('Unhandled rejection:', err);
    server.close(() => process.exit(1));
  });
};
start();

const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = require('./app');
const connectDB = require('./config/db');
const User = require('./models/User');
const seedData = require('./database/seedData');

const PORT = process.env.PORT || 5000;

// Connect Database & Start Server
connectDB().then(async () => {
  // Auto-seed if database is brand new
  const userCount = await User.countDocuments({});
  if (userCount === 0) {
    console.log('🌱 Empty database detected! Auto-seeding sample platform content...');
    await seedData();
  }

  app.listen(PORT, () => {
    console.log(`🚀 Ekrida Backend Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
    console.log(`📡 API URL: http://localhost:${PORT}/api`);
  });
});

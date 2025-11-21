const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');

// Test script to verify users exist and passwords work
const testLogin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected for testing');

    const testCredentials = [
      { email: 'farmer1@example.com', password: 'password123', role: 'farmer' },
      { email: 'farmer2@example.com', password: 'password123', role: 'farmer' },
      { email: 'consumer1@example.com', password: 'password123', role: 'consumer' },
      { email: 'consumer2@example.com', password: 'password123', role: 'consumer' },
      { email: 'student1@example.com', password: 'password123', role: 'student' },
      { email: 'student2@example.com', password: 'password123', role: 'student' },
      { email: 'admin@example.com', password: 'admin123', role: 'admin' },
    ];

    console.log('\n🔍 Testing Login Credentials...\n');

    for (const cred of testCredentials) {
      const user = await User.findOne({ email: cred.email });
      
      if (!user) {
        console.log(`❌ ${cred.email} - User NOT FOUND in database`);
        console.log('   → Run: npm run seed\n');
      } else {
        const isValid = await user.comparePassword(cred.password);
        if (isValid) {
          console.log(`✅ ${cred.email} - Password is CORRECT`);
          console.log(`   Role: ${user.role}, Verified: ${user.isVerified}`);
        } else {
          console.log(`❌ ${cred.email} - Password is INCORRECT`);
          console.log(`   Expected password: ${cred.password}`);
          console.log('   → User exists but password doesn\'t match');
          console.log('   → Run: npm run seed to recreate users\n');
        }
      }
    }

    // Count all users
    const userCount = await User.countDocuments();
    console.log(`\n📊 Total users in database: ${userCount}`);

    if (userCount === 0) {
      console.log('\n⚠️  Database is empty!');
      console.log('   → Run: npm run seed to populate database\n');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

testLogin();


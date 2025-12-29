const mongoose = require('mongoose');
const { db } = require('./index.js');

async function connectDB() {
  if (!db?.uri) {
    throw new Error('MongoDB URI is missing');
  }

  try {
    await mongoose.connect(db.uri, {
      minPoolSize: 5,
      maxPoolSize: 20,
      serverSelectionTimeoutMS: 5000
    });

    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1); // fail fast (important for Docker)
  }
}

/* Connection lifecycle logs */
mongoose.connection.on('disconnected', () => {
  console.warn('⚠️ MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('🔁 MongoDB reconnected');
});

module.exports = connectDB;

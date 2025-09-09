const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Check if we're in development mode without MongoDB
    if (process.env.NODE_ENV === 'development-no-db') {
      console.log('Running in development mode without MongoDB');
      return;
    }
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    console.log('Continuing without database connection...');
  }
};

module.exports = connectDB;
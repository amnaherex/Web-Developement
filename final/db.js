const mongoose = require('mongoose');

// Connects using MONGO_URI from .env; stops the process if it cannot connect
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Could not connect to MongoDB. Check MONGO_URI in .env and that MongoDB is running.');
        console.error('Reason:', err.message);
        process.exit(1);
    }
}

module.exports = connectDB;

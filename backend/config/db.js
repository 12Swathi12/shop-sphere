const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        console.log(`Database Name: ${conn.connection.name}`);
        console.log('Successfully established connection to MongoDB instance.');
    } catch (error) {
        console.error(`Error: ${error.message}`);
        console.error('Failed to connect to MongoDB. Please ensure mongod is running.');
        process.exit(1);
    }
};

module.exports = connectDB;

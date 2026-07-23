
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Order = require('./models/Order');
const bcrypt = require('bcryptjs');

dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const generateData = async () => {
    await connectDB();

    try {
        await Order.deleteMany();
        await User.deleteMany();

        console.log('Cleared Database...');

        const users = [
            { name: 'Admin User', email: 'admin@example.com', password: 'password123', role: 'admin' },
            { name: 'Alice Johnson', email: 'alice@example.com', password: 'password123', role: 'user' },
            { name: 'Bob Smith', email: 'bob@example.com', password: 'password123', role: 'user' },
            { name: 'Charlie Brown', email: 'charlie@example.com', password: 'password123', role: 'user' },
            { name: 'Diana Prince', email: 'diana@example.com', password: 'password123', role: 'user' },
            { name: 'Evan Wright', email: 'evan@example.com', password: 'password123', role: 'user' }
        ];

        const createdUsers = [];
        for (const user of users) {
            const newUser = await User.create(user);
            createdUsers.push(newUser);
        }

        console.log(`Created ${createdUsers.length} Users...`);

        const products = [
            { name: 'Laptop Pro', price: 1200 },
            { name: 'Wireless Mouse', price: 25 },
            { name: 'Gaming Monitor', price: 350 },
            { name: 'Mechanical Keyboard', price: 150 },
            { name: 'USB-C Hub', price: 45 },
            { name: 'Headphones', price: 200 }
        ];

        const orders = [];
        const userIds = createdUsers.filter(u => u.role === 'user').map(u => u._id);

        // Generate 100 random orders over the last 12 months
        for (let i = 0; i < 100; i++) {
            const randomUser = userIds[Math.floor(Math.random() * userIds.length)];
            const randomProduct = products[Math.floor(Math.random() * products.length)];
            const randomStatus = Math.random() > 0.1 ? 'completed' : 'pending'; // 90% completed

            // Random date in past 12 months
            const date = new Date();
            date.setMonth(date.getMonth() - Math.floor(Math.random() * 12));
            date.setDate(Math.floor(Math.random() * 28) + 1);

            orders.push({
                userId: randomUser,
                product: randomProduct.name,
                amount: randomProduct.price,
                status: randomStatus,
                createdAt: date
            });
        }

        await Order.insertMany(orders);
        console.log(`Created ${orders.length} Orders...`);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

generateData();

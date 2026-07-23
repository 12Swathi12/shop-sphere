const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Socket.IO Setup
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all origins for simplicity in this demo, restrict in prod
        methods: ["GET", "POST"]
    }
});

// Make io accessible in routes
app.set('socketio', io);

io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);
    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

const mongoose = require('mongoose');
const Order = require('./models/Order');

// Fallback strategy for Standalone MongoDB
const startPollingFallback = async () => {
    console.log('Starting polling fallback for real-time updates (Interval: 2s)...');
    let lastCount = 0;
    let lastMaxUpdate = null;

    // Initial State
    try {
        lastCount = await Order.countDocuments();
        const latestDoc = await Order.findOne().sort({ updatedAt: -1 });
        lastMaxUpdate = latestDoc ? latestDoc.updatedAt.getTime() : null;
    } catch (e) { console.error(e); }

    setInterval(async () => {
        try {
            const currentCount = await Order.countDocuments();
            const latestDoc = await Order.findOne().sort({ updatedAt: -1 });
            const currentMaxUpdate = latestDoc ? latestDoc.updatedAt.getTime() : null;

            if (currentCount !== lastCount || currentMaxUpdate !== lastMaxUpdate) {
                console.log('Database change detected via polling!');
                io.emit('ordersUpdated', { type: 'polling_change' });
                lastCount = currentCount;
                lastMaxUpdate = currentMaxUpdate;
            }
        } catch (error) { /* silent fail */ }
    }, 2000);
};

const setupChangeStreams = () => {
    try {
        const orderCollection = mongoose.connection.collection('orders');
        const changeStream = orderCollection.watch();

        changeStream.on('change', (change) => {
            console.log('MongoDB Change Detected:', change.operationType);

            // Map MongoDB operations to socket events
            switch (change.operationType) {
                case 'insert':
                    io.emit('newOrder', change.fullDocument);
                    break;
                case 'update':
                case 'replace':
                    io.emit('ordersUpdated', change.documentKey);
                    break;
                case 'delete':
                    io.emit('ordersDeleted', change.documentKey);
                    break;
                default:
                    break;
            }
        });

        // Add error listener to prevent crash on non-replica set MongoDB
        changeStream.on('error', (error) => {
            console.log('MongoDB Change Stream Error:', error.message);
            console.log('Switching to Polling Strategy...');
            changeStream.close();
            startPollingFallback();
        });

        console.log('MongoDB Change Stream active: Listening for direct database changes...');
    } catch (error) {
        console.warn('MongoDB Change Streams failed to init. Switching to Polling Strategy.');
        startPollingFallback();
    }
};

mongoose.connection.once('open', () => {
    setupChangeStreams();
});

// Routes Placeholder
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Import Routes
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/analytics', analyticsRoutes);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

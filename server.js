require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Import routes
const authRoutes = require('./routes/auth');
const bookingRoutes = require('./routes/bookings');
const theatreRoutes = require('./routes/theatres');
const enquiryRoutes = require('./routes/enquiries');
const reviewRoutes = require('./routes/reviews');
const paymentRoutes = require('./routes/payments');

const app = express();
const PORT = process.env.PORT || 5000;

// ========== MIDDLEWARE ==========
app.use(cors({
    origin: process.env.FRONTEND_URL || '*',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '..')));

// ========== API ROUTES ==========
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/theatres', theatreRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/payments', paymentRoutes);

// ========== HEALTH CHECK ==========
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Carnival Castle API is running!',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});

// ========== API DOCS ==========
app.get('/api', (req, res) => {
    res.json({
        name: 'Carnival Castle API',
        version: '1.0.0',
        endpoints: {
            auth: {
                'POST /api/auth/signup': 'Create new account',
                'POST /api/auth/login': 'Login to account',
                'GET /api/auth/profile': 'Get user profile (auth required)',
                'PUT /api/auth/profile': 'Update profile (auth required)',
                'PUT /api/auth/change-password': 'Change password (auth required)'
            },
            theatres: {
                'GET /api/theatres': 'List all theatres (filter by branch, capacity)',
                'GET /api/theatres/:id': 'Get theatre details',
                'GET /api/theatres/branch/:name': 'Get theatres by branch'
            },
            bookings: {
                'POST /api/bookings': 'Create booking (auth required)',
                'GET /api/bookings/my-bookings': 'Get my bookings (auth required)',
                'GET /api/bookings/:id': 'Get booking details (auth required)',
                'PUT /api/bookings/:id/cancel': 'Cancel booking (auth required)',
                'GET /api/bookings/availability/:theatreId?date=YYYY-MM-DD': 'Check slot availability'
            },
            payments: {
                'POST /api/payments/create-order': 'Create Razorpay order (auth required)',
                'POST /api/payments/verify': 'Verify payment (auth required)',
                'GET /api/payments/status/:bookingId': 'Check payment status (auth required)'
            },
            enquiries: {
                'POST /api/enquiries': 'Submit enquiry/get quote'
            },
            reviews: {
                'GET /api/reviews': 'Get approved reviews',
                'POST /api/reviews': 'Submit review (auth required)'
            }
        }
    });
});

// ========== CATCH-ALL: Serve frontend ==========
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// ========== ERROR HANDLER ==========
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// ========== DATABASE & START ==========
const startServer = async () => {
    try {
        // Connect to MongoDB
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/carnival-castle';
        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB');

        app.listen(PORT, () => {
            console.log(`\n🏰 Carnival Castle Server running on http://localhost:${PORT}`);
            console.log(`📋 API Docs: http://localhost:${PORT}/api`);
            console.log(`💚 Health Check: http://localhost:${PORT}/api/health`);
            console.log(`🌐 Frontend: http://localhost:${PORT}\n`);
        });
    } catch (error) {
        console.error('❌ Failed to connect to MongoDB:', error.message);
        console.log('\n📝 Make sure MongoDB is running. You can:');
        console.log('   1. Install MongoDB locally: https://www.mongodb.com/try/download');
        console.log('   2. Use MongoDB Atlas (cloud): https://www.mongodb.com/atlas');
        console.log('   3. Update MONGODB_URI in server/.env\n');
        process.exit(1);
    }
};

startServer();

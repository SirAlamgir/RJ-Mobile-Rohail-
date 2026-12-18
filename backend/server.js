
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const path = require('path');

// Environment variables
dotenv.config({ path: path.join(__dirname, '.env') });

// Database
const connectDB = require('./config/db');

// Error handler
const errorHandler = require('./middleware/errorHandler');

// Routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const brandRoutes = require('./routes/brands');
const categoryRoutes = require('./routes/categories');
const orderRoutes = require('./routes/orders');
const reviewRoutes = require('./routes/reviews');
const wishlistRoutes = require('./routes/wishlist');
const adminRoutes = require('./routes/admin');
const uploadRoutes = require('./routes/upload');

// Initialize Express
const app = express();

// Security
app.use(
    helmet({
        crossOriginResourcePolicy: {
            policy: 'cross-origin'
        }
    })
);

// CORS
const allowedOrigins = [
    'https://frontend-sand-phi-as70sfj9j1.vercel.app',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5174',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        if (
            process.env.NODE_ENV !== 'production' &&
            (origin.startsWith('http://localhost:') ||
             origin.startsWith('http://127.0.0.1:'))
        ) {
            return callback(null, true);
        }

        return callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false
});

app.use('/api', apiLimiter);

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 50,
    standardHeaders: true,
    legacyHeaders: false
});

app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);
app.use('/api/auth/forgot-password', authLimiter);

// Root endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'RJ Mobile Backend is running successfully!'
    });
});

// Health check (does not require database)
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'RJ Mobile API is running smoothly',
        timestamp: new Date().toISOString()
    });
});

// Database connection management
let dbConnectionPromise = null;

async function ensureDB(req, res, next) {
    try {
        if (!dbConnectionPromise) {
            dbConnectionPromise = connectDB().catch(error => {
                dbConnectionPromise = null;
                throw error;
            });
        }

        await dbConnectionPromise;
        next();

    } catch (error) {
        console.error('Database connection error:', error);
        next(error);
    }
}

// Protect API routes with database connection
app.use('/api', ensureDB);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/brands', brandRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API endpoint not found',
        path: req.originalUrl
    });
});

// Global error handler
app.use(errorHandler);

// Local development server only
const PORT = process.env.PORT || 5000;

if (require.main === module) {
    (async () => {
        try {
            await connectDB();

            console.log('Database connected successfully');

            app.listen(PORT, () => {
                console.log(`RJ Mobile Server running on port ${PORT}`);
            });

        } catch (error) {
            console.error('Failed to start server:', error);
            process.exit(1);
        }
    })();
}

module.exports = app;


const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const resolutionRoutes = require('./routes/resolutionRoutes');

const authenticateToken = require('./middleware/authMiddleware');
const authorizeRole = require('./middleware/authorizeRole');

const app = express();

// Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

// Route utama
app.get('/', (req, res) => {
    res.json({
        success: true,
        service: 'CampusCare API Gateway',
        message: 'API Gateway berhasil dijalankan'
    });
});

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        status: 'healthy',
        service: 'gateway'
    });
});

// Route autentikasi
app.use('/auth', authRoutes);

// Route Complaint Service
app.use('/api/complaints', complaintRoutes);

// Route Resolution Service
app.use('/api/resolutions', resolutionRoutes);

// Route profil pengguna yang membutuhkan JWT
app.get('/auth/me', authenticateToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Token valid.',
        user: req.user
    });
});

// Endpoint khusus staf
app.get(
    '/staff/dashboard',
    authenticateToken,
    authorizeRole('staff'),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: 'Selamat datang di dashboard staf.',
            user: req.user
        });
    }
);

module.exports = app;

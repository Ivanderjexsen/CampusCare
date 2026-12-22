const express = require('express');
const axios = require('axios');

const authenticateToken = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/authorizeRole');
const SERVICES = require('../config/services');

const router = express.Router();

// Menyimpan tanggapan staf
router.post(
    '/',
    authenticateToken,
    authorizeRole('staff'),
    async (req, res) => {
        try {
            const { complaint_id, response, follow_up } = req.body;

            const result = await axios.post(
                `${SERVICES.resolution}/resolutions`,
                {
                    complaint_id,
                    response,
                    follow_up,
                    staff_id: req.user.id,
                    staff_name: req.user.name
                }
            );

            res.status(result.status).json(result.data);
        } catch (error) {
            res.status(error.response?.status || 502).json(
                error.response?.data || {
                    success: false,
                    message: 'Resolution Service tidak dapat dihubungi.'
                }
            );
        }
    }
);

// Melihat tanggapan berdasarkan ID pengaduan
router.get(
    '/complaint/:complaintId',
    authenticateToken,
    async (req, res) => {
        try {
            const result = await axios.get(
                `${SERVICES.resolution}/resolutions/complaint/${req.params.complaintId}`
            );

            res.status(result.status).json(result.data);
        } catch (error) {
            res.status(error.response?.status || 502).json(
                error.response?.data || {
                    success: false,
                    message: 'Resolution Service tidak dapat dihubungi.'
                }
            );
        }
    }
);

// Memperbarui status pengaduan (khusus staf)
router.patch(
    '/complaint/:complaintId/status',
    authenticateToken,
    authorizeRole('staff'),
    async (req, res) => {
        try {
            const { status } = req.body;

            const result = await axios.patch(
                `${SERVICES.resolution}/resolutions/complaint/${req.params.complaintId}/status`,
                {
                    status,
                    staff_id: req.user.id,
                    staff_name: req.user.name
                }
            );

            res.status(result.status).json(result.data);
        } catch (error) {
            res.status(error.response?.status || 502).json(
                error.response?.data || {
                    success: false,
                    message: 'Resolution Service tidak dapat dihubungi.'
                }
            );
        }
    }
);

module.exports = router;

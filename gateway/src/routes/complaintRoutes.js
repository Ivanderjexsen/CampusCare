
const express = require('express');
const axios = require('axios');

const authenticateToken = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/authorizeRole');
const SERVICES = require('../config/services');

const router = express.Router();

// Melihat daftar pengaduan
router.get(
    '/',
    authenticateToken,
    async (req, res) => {
        try {
            const response = await axios.get(
                `${SERVICES.complaint}/complaints`
            );

            // Staf dapat melihat seluruh pengaduan.
            if (req.user.role === 'staff') {
                return res.status(response.status).json(response.data);
            }

            // Mahasiswa hanya melihat pengaduan miliknya.
            if (req.user.role === 'student') {
                const complaints = response.data.data.filter(
                    complaint => Number(complaint.student_id) === Number(req.user.id)
                );

                return res.status(response.status).json({
                    ...response.data,
                    data: complaints
                });
            }

            return res.status(403).json({
                success: false,
                message: 'Role tidak memiliki akses.'
            });

        } catch (error) {
            return res.status(error.response?.status || 502).json(
                error.response?.data || {
                    success: false,
                    message: 'Complaint Service tidak dapat dihubungi.'
                }
            );
        }
    }
);

// Mengajukan pengaduan (khusus mahasiswa)
router.post(
    '/',
    authenticateToken,
    authorizeRole('student'),
    async (req, res) => {
        try {
            const { title, category, description } = req.body;

            const response = await axios.post(
                `${SERVICES.complaint}/complaints`,
                {
                    student_id: req.user.id,
                    title,
                    category,
                    description
                }
            );

            return res.status(response.status).json(response.data);

        } catch (error) {
            return res.status(error.response?.status || 502).json(
                error.response?.data || {
                    success: false,
                    message: 'Complaint Service tidak dapat dihubungi.'
                }
            );
        }
    }
);

// Melihat detail pengaduan
router.get(
    '/:id',
    authenticateToken,
    async (req, res) => {
        try {
            const response = await axios.get(
                `${SERVICES.complaint}/complaints/${req.params.id}`
            );

            const complaint = response.data.data;

            if (!complaint) {
                return res.status(404).json({
                    success: false,
                    message: 'Pengaduan tidak ditemukan.'
                });
            }

            // Mahasiswa hanya boleh melihat detail pengaduan sendiri.
            if (
                req.user.role === 'student' &&
                Number(complaint.student_id) !== Number(req.user.id)
            ) {
                return res.status(403).json({
                    success: false,
                    message: 'Anda tidak memiliki akses ke pengaduan ini.'
                });
            }

            // Hanya mahasiswa dan staf yang diperbolehkan.
            if (!['student', 'staff'].includes(req.user.role)) {
                return res.status(403).json({
                    success: false,
                    message: 'Role tidak memiliki akses.'
                });
            }

            return res.status(response.status).json(response.data);

        } catch (error) {
            return res.status(error.response?.status || 502).json(
                error.response?.data || {
                    success: false,
                    message: 'Complaint Service tidak dapat dihubungi.'
                }
            );
        }
    }
);

module.exports = router;

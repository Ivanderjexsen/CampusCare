const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Data pengguna sementara untuk pengujian.
// Nantinya akan diganti dengan data dari database.
const users = [
    {
        id: 1,
        name: 'Admin CampusCare',
        username: 'admin',
        password: bcrypt.hashSync('admin123', 10),
        role: 'staff'
    },
    {
        id: 2,
        name: 'Mahasiswa CampusCare',
        username: 'mahasiswa',
        password: bcrypt.hashSync('mhs123', 10),
        role: 'student'
    }
];

// Endpoint login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username dan password wajib diisi.'
            });
        }

        const user = users.find(item => item.username === username);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Username atau password salah.'
            });
        }

        const passwordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordValid) {
            return res.status(401).json({
                success: false,
                message: 'Username atau password salah.'
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                name: user.name,
                username: user.username,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || '1d'
            }
        );

        return res.status(200).json({
            success: true,
            message: 'Login berhasil.',
            token,
            user: {
                id: user.id,
                name: user.name,
                username: user.username,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login error:', error);

        return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.'
        });
    }
});

module.exports = router;

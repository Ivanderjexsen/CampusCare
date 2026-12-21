const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    // Memastikan token tersedia
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Akses ditolak. Token autentikasi tidak ditemukan.'
        });
    }

    const token = authHeader.split(' ')[1];

    // Memverifikasi token JWT
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({
                success: false,
                message: 'Token tidak valid atau sudah kedaluwarsa.'
            });
        }

        req.user = decoded;
        next();
    });
}

module.exports = authenticateToken;

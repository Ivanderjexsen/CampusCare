const SERVICES = {
    complaint: process.env.COMPLAINT_SERVICE_URL || 'http://127.0.0.1:8000/api',
    resolution: process.env.RESOLUTION_SERVICE_URL || 'http://127.0.0.1:5000'
};

module.exports = SERVICES;

require('dotenv').config();

const app = require('./app');

const PORT = process.env.GATEWAY_PORT || 8080;

app.listen(PORT, () => {
    console.log(`CampusCare API Gateway berjalan di http://localhost:${PORT}`);
});

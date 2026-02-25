/**
 * Main application entry point.
 * Realized by Samuel Mazo
 */

const express = require('express');
const cors = require('cors');
const financialController = require('./controllers/financialController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/financial/summary', financialController.getSummary);

app.listen(PORT, () => {
    console.log(`Servidor de El Concierge Financiero corriendo en http://localhost:${PORT}`);
    console.log(`Proyecto realizado por Samuel Mazo`);
});

module.exports = app;

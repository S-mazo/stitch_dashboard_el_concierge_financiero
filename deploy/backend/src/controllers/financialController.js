/**
 * Controller layer: Handle HTTP requests.
 * Realized by Samuel Mazo
 */

const financialService = require('../services/financialService');

const getSummary = (req, res) => {
    try {
        const summary = financialService.getDashboardSummary();
        res.status(200).json(summary);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener el resumen financiero", error });
    }
};

module.exports = {
    getSummary
};

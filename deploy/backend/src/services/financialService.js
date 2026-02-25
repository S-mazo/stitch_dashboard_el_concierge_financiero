/**
 * Service layer: Business logic for financial data.
 * Realized by Samuel Mazo
 */

const { financialData } = require('../models/financialModel');

const getDashboardSummary = () => {
    // Here we could add logic to format data or calculate totals
    return financialData;
};

const getRecentActivity = () => {
    return financialData.recentActivity;
};

module.exports = {
    getDashboardSummary,
    getRecentActivity
};

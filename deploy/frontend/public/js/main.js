/**
 * Main Frontend Controller: Entry point for UI interactions.
 * Realized by Samuel Mazo
 */

import DashboardService from './logic/dashboardService.js';

document.addEventListener('DOMContentLoaded', async () => {
    console.log("Dashboard El Concierge Financiero - Ready");
    console.log("Realizado por Samuel Mazo");

    try {
        const data = await DashboardService.fetchFinancialSummary();
        updateUI(data);
    } catch (error) {
        console.error("Initialization failed:", error);
    }

    setupEventListeners();
});

function updateUI(data) {
    // This function would usually update the DOM elements
    // For now, it logs the data fetched from the service layer
    console.log("Updating UI with data:", data);
}

function setupEventListeners() {
    const transactionBtn = document.querySelector('button:contains("Ejecutar Transacción")');
    if (transactionBtn) {
        transactionBtn.addEventListener('click', () => {
            alert("Iniciando transacción segura...");
        });
    }
}

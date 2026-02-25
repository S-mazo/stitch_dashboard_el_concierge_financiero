/**
 * Model layer: Mock data for the dashboard.
 * Realized by Samuel Mazo
 */

const financialData = {
    portfolioValue: 1240500.00,
    portfolioGrowth: 2.4,
    annualPerformance: 15.8,
    benchmarkPerformance: 1.5,
    dailyGain: 4230.50,
    dailyGrowth: 0.8,
    assetAllocation: [
        { name: "Tecnología", value: 40, color: "#0f3bbd" },
        { name: "Finanzas", value: 30, color: "#D4AF37" },
        { name: "Cripto", value: 20, color: "#0ea5e9" },
        { name: "Otros", value: 10, color: "#slate-700" }
    ],
    recentActivity: [
        { asset: "Apple Inc.", symbol: "AAPL", type: "COMPRA", date: "Hoy, 10:23 AM", quantity: 15, total: 2625.00 },
        { asset: "Tesla Inc.", symbol: "TSLA", type: "VENTA", date: "Ayer, 3:45 PM", quantity: 5, total: 1120.00 },
        { asset: "Bitcoin", symbol: "BTC", type: "COMPRA", date: "22 Oct, 9:00 AM", quantity: 0.05, total: 1850.00 }
    ]
};

module.exports = {
    financialData
};

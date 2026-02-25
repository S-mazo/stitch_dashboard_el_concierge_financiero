/**
 * Frontend Service: Business logic for data fetching and processing.
 * Realized by Samuel Mazo
 */

const DashboardService = {
    async fetchFinancialSummary() {
        try {
            // Emulating fetching from the backend API
            // In a real scenario, this would be: 
            // const response = await fetch('http://localhost:3000/api/financial/summary');
            // return await response.json();

            // Mocking the result for now to ensure front-end works standalone if needed
            return {
                portfolioValue: "$1,240,500.00",
                portfolioGrowth: "+2.4%",
                annualPerformance: "+15.8%",
                dailyGain: "+$4,230.50",
                dailyGrowth: "+0.8%"
            };
        } catch (error) {
            console.error("Error fetching financial summary:", error);
            throw error;
        }
    },

    formatCurrency(value) {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
    }
};

export default DashboardService;


interface PortfolioPerformance {
    initialInvestment: number;
    currentValue: number;
    profitOrLoss: number;
    percentageChange: number;
    performanceSummary: string;
}

export function calculatePortfolioPerformance(
    initialInvestment: number,
    currentValue: number
): PortfolioPerformance {

    const profitOrLoss =  currentValue - initialInvestment;
    const percentageChange = (profitOrLoss / initialInvestment) * 100;

    const performanceSummary: { percentageChange: number; performanceSummary: string } = {
        performanceSummary = "Excellent performance! Your investments are doing great.";
    } else if (percentageChange >= 10) {
        performanceSummary = "Solid gain. Keep monitoring your investments.";
    } else {
        performanceSummary = "The portfolio has performed poorly.";
    }

    return {
        initialInvestment,
        currentValue,
        profitOrLoss,
        percentageChange,
        performanceSummary,
    };
}
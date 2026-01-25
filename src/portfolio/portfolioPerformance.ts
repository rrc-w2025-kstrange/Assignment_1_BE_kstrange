export function calculatePortfolioPerformance(
    initialInvestment: number,
    currentValue: number
){
    const profitOrLoss =  currentValue - initialInvestment;
    const percentageChange = (profitOrLoss / initialInvestment) * 100;

    let performanceSummary: string = "No change. Your portfolio is holding steady.";

    if (percentageChange >= 30) {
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
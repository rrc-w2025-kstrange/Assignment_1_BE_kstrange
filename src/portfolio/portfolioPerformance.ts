/**
 * Represents the performance of a financial portfolio.
 */
interface PortfolioPerformance {
    /** The amount initially invested */
    initialInvestment: number;
    /** The current value of the portfolio */
    currentValue: number;
    /** The profit or loss calculated as (currentValue - initialInvestment) */
    profitOrLoss: number;
    /** The percentage change of the portfolio value */
    percentageChange: number;
    /** A summary of the portfolio performance */
    performanceSummary: string;
}

/**
 * Calculates the performance of a portfolio based on initial investment and current value.
 * 
 * @param initialInvestment - The initial amount of money invested
 * @param currentValue - The current value of the investment
 * @returns An object containing the portfolio performance, including profit/loss, 
 *          percentage change, and a descriptive performance summary
 */
export function calculatePortfolioPerformance(
    initialInvestment: number,
    currentValue: number
): PortfolioPerformance {

    const profitOrLoss =  currentValue - initialInvestment;
    const percentageChange = (profitOrLoss / initialInvestment) * 100;

    const performanceSummary: string = 
    percentageChange >= 30 && "Excellent performance! Your investments are doing great." ||
    percentageChange >= 10 && "Solid gain. Keep monitoring your investments." ||
    percentageChange > 0 && "Modest gain. Your portfolio is growing slowly." ||
    percentageChange === 0 && "No change. Your portfolio is holding steady." ||
    percentageChange >= -10 && "Minor loss. Stay calm and review your options." ||
    "Significant loss. Review your portfolio strategy.";
    
    return {
        initialInvestment,
        currentValue,
        profitOrLoss,
        percentageChange,
        performanceSummary,
    };
}
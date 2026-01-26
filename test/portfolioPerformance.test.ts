import { calculatePortfolioPerformance } from "../src/portfolio/portfolioPerformance";


/**
 * Test suite for the calculatePortfolioPerformance function.
 * 
 * Verifies that the function correctly calculates profit/loss, percentage change,
 * and returns the appropriate performance summary for different investment scenarios.
 */
describe("calculatePortfolioPerformance", () => {

  /**
   * Test scenarios for positive gains (portfolio value increases).
   */
  describe("positive gains", () => {

    /**
     * Test case: Should return "Excellent performance" for a 30% or above gain.
     */
    it("should return 'Excellent performance' for a 30% or above gain", () => {
      // Arrange
      const initialInvestment = 10000;
      const currentValue = 13000;

      // Act
      const result = calculatePortfolioPerformance(initialInvestment, currentValue);

      // Assert
      expect(result).toEqual({
        initialInvestment: 10000,
        currentValue: 13000,
        profitOrLoss: 3000,
        percentageChange: 30,
        performanceSummary: "Excellent performance! Your investments are doing great."
      });
    });

    /**
     * Test case: Should return "Solid gain" for a gain greater or equal to 10% but below 30%.
     */
    it("should return 'Solid gain' for a gain greater or equal to 10% but below 30%", () => {
      // Arrange
      const initialInvestment = 10000;
      const currentValue = 12999.9;

      // Act
      const result = calculatePortfolioPerformance(initialInvestment, currentValue);

      // Assert
      expect(result).toEqual({
        initialInvestment: 10000,
        currentValue: 12999.9,
        profitOrLoss: 2999.8999999999996,
        percentageChange: 29.999,
        performanceSummary: "Solid gain. Keep monitoring your investments."
      });
    });
  });


  /**
   * Test scenarios for modest gains and no change (0–10% gain or no change).
   */
  describe("modest gains and no change", () => {

    /**
     * Test case: Should return "Modest gain" for gains below 10% but above 0%.
     */
    it("should return 'Modest gain' for gains below 10% but above 0%", () => {
      // Arrange
      const initialInvestment = 10000;
      const currentValue = 10999.9;

      // Act
      const result = calculatePortfolioPerformance(initialInvestment, currentValue);

      // Assert
      expect(result).toEqual({
        initialInvestment: 10000,
        currentValue: 10999.9,
        profitOrLoss: 999.8999999999996,
        percentageChange: 9.998999999999997,
        performanceSummary: "Modest gain. Your portfolio is growing slowly."
      });
    });

    /**
     * Test case: Should return "No change" when current value equals initial investment.
     */
    it("should return 'No change' when current value equals initial investment", () => {
      // Arrange
      const initialInvestment = 10000;
      const currentValue = 10000;

      // Act
      const result = calculatePortfolioPerformance(initialInvestment, currentValue);

      // Assert
      expect(result).toEqual({
        initialInvestment: 10000,
        currentValue: 10000,
        profitOrLoss: 0,
        percentageChange: 0,
        performanceSummary: "No change. Your portfolio is holding steady."
      });
    });
  });
});

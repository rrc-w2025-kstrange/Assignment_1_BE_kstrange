import request, { Response } from "supertest";
import app from "../src/app";

/**
 * Test suite for the Portfolio Performance endpoint.
 * 
 * Verifies that the endpoint correctly calculates portfolio performance
 * and returns the expected JSON structure and performance summary based on
 * different investment scenarios.
 */
describe("GET /api/v1/portfolio/performance", () => {

    /**
     * Test case: Ensure the endpoint returns "Excellent performance"
     * for a 30% or above gain.
     */
    it("should return 'Excellent performance' for a 30% or above gain", async () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 13000;

        // Act
        const response: Response = await request(app)
            .get("/api/v1/portfolio/performance")
            .query({initialInvestment, currentValue});

        // Assert
        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            initialInvestment: 10000,
            currentValue: 13000,
            profitOrLoss: 3000,
            percentageChange: 30,
            performanceSummary: "Excellent performance! Your investments are doing great."
        });
    });

    /**
     * Test case: Ensure the endpoint returns "Significant loss"
     * when the loss is greater than 10%.
     */
    it("should return 'Significant loss' when loss is more than 10%", async () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 8999.9;

        // Act
        const response: Response = await request(app)
            .get("/api/v1/portfolio/performance")
            .query({initialInvestment, currentValue});

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.performanceSummary).toBe(
            "Significant loss. Review your portfolio strategy."
        );
    });
});

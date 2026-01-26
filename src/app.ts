import express, { Express } from "express";
import { calculatePortfolioPerformance } from "./portfolio/portfolioPerformance";

/**
 * Initializes the Express application.
 */
const app: Express = express();

/**
 * Health check endpoint.
 * 
 * GET /api/v1/health
 * 
 * Returns basic information about the API status, uptime, timestamp, and version.
 * 
 * @param req - Express request object
 * @param res - Express response object
 * @returns JSON object containing API health information
 */
app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});


/**
 * Portfolio performance endpoint.
 * 
 * GET /api/v1/portfolio/performance
 * 
 * Calculates the portfolio performance based on initial investment and current value.
 * Accepts query parameters:
 * - initialInvestment: number
 * - currentValue: number
 * 
 * @param req - Express request object containing query parameters
 * @param res - Express response object
 * @returns JSON object containing portfolio performance details
 */
app.get("/api/v1/portfolio/performance", (req, res) => {
    let initialInvestment = Number(req.query.initialInvestment);
    let currentValue = Number(req.query.currentValue);

    const performance = calculatePortfolioPerformance(
        initialInvestment,
        currentValue
    )

    res.json(performance);
})

export default app;
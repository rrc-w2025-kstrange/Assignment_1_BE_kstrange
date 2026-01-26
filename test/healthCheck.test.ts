import request, { Response } from "supertest";
import app from "../src/app";

/**
 * Test suite for the Health Check endpoint.
 * 
 * Verifies that the server's health status endpoint is working correctly
 * and returns the expected JSON structure.
 */
describe("GET /api/v1/health", () => {
    /**
     * Test case: Ensure the health endpoint returns status 200 and contains
     * the fields `status`, `uptime`, `timestamp`, and `version`.
     */
    it("should return server health status", async () => {
        const response: Response = await request(app).get("/api/v1/health");
        expect(response.status).toBe(200);
        expect(response.body.status).toBe("OK");
        expect(response.body).toHaveProperty("uptime");
        expect(response.body).toHaveProperty("timestamp");
        expect(response.body).toHaveProperty("version");
    });
});
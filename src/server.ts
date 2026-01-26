import app from "./app";
import { Server } from "http";

/**
 * The port on which the Express server will listen.
 * Reads from the environment variable PORT or defaults to 3000.
 */
const PORT: string | number = process.env.PORT || 3000;


/**
 * Starts the Express server and listens for incoming requests.
 * 
 * @type {Server} server - The HTTP server instance returned by app.listen.
 * Logs a message to the console when the server is successfully running.
 */
const server: Server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

export { server };
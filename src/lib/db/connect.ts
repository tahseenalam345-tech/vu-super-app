import mongoose from "mongoose";

// We define a strict type for our cached connection
type ConnectionObject = {
    isConnected?: number;
};

const connection: ConnectionObject = {};

/**
 * Connects to MongoDB using Mongoose.
 * Uses a cached connection if one already exists to prevent connection pooling issues in Serverless environments.
 */
async function dbConnect(): Promise<void> {
    // Check if we have a connection to our database already
    if (connection.isConnected) {
        console.log("Already connected to the database.");
        return;
    }

    // Ensure the environment variable is set
    if (!process.env.MONGODB_URI) {
        throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
    }

    try {
        // Attempt to connect to the database
        const db = await mongoose.connect(process.env.MONGODB_URI, {
            // Future-proofing options can be added here if needed
        });

        connection.isConnected = db.connections[0].readyState;
        console.log("Database connected successfully.");
    } catch (error) {
        console.error("Database connection failed:", error);
        // Graceful exit in case of connection failure
        process.exit(1);
    }
}

export default dbConnect;
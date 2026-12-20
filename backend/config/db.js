import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;

        if (!uri) {
            throw new Error("MONGO_URI is not defined");
        }

        const conn = await mongoose.connect(uri, {
            family: 4,
            serverSelectionTimeoutMS: 10000,
        });

        console.log(`MongoDB connected: ${conn.connection.host}`);

    } catch (err) {
        console.error("MongoDB error name:", err.name);
        console.error("MongoDB error message:", err.message);

        if (err.reason?.servers) {
            for (const [host, server] of err.reason.servers) {
                console.error("Server:", host);
                console.error("Reason:", server.error?.message);
            }
        }

        process.exit(1);
    }
};
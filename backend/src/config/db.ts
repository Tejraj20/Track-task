import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

let isMongoConnected = false;

export async function connectDB(): Promise<boolean> {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    console.error("❌ No MONGODB_URI environment variable found.");
    isMongoConnected = false;
    return false;
  }

  try {
    // Disable buffering of commands so queries fail immediately if not connected
    mongoose.set("bufferCommands", false);

    // Set connection timeout to 5 seconds so it doesn't hang indefinitely in case of bad credentials
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("🚀 Connected to MongoDB Atlas successfully!");
    isMongoConnected = true;
    return true;
  } catch (error) {
    console.error("❌ MongoDB connection error:", (error as Error).message);
    isMongoConnected = false;
    return false;
  }
}

export function getIsMongoConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

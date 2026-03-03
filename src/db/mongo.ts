import { MongoClient } from "mongodb";

const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017";

export const client = new MongoClient(mongoUri);
export const db = client.db("algorithmsDB");

export const runMongo = async () => {
  try {
    await client.connect();
    await db.command({ ping: 1 });
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    await client.close();
  }
};

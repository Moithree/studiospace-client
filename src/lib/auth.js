import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

const globalForMongo = globalThis;

if (!globalForMongo.__eventsMongoClient) {
  const client = new MongoClient(uri);
  globalForMongo.__eventsMongoClient = client;
  globalForMongo.__eventsMongoClientPromise = client.connect();
}

await globalForMongo.__eventsMongoClientPromise;

const db = globalForMongo.__eventsMongoClient.db("mission-scic");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  baseURL: process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  trustedOrigins: [
    "http://localhost:3000",
    "https://studiospace-client-taupe.vercel.app",
  ],
  emailAndPassword: {
    enabled: true,
  },
});
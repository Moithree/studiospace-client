import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const uri =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mission-scic";

const globalForMongo = globalThis;
const client =
  globalForMongo.__studioSpaceMongoClient || new MongoClient(uri);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.__studioSpaceMongoClient = client;
}

const db = client.db("mission-scic");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
  },
  secret:
    process.env.BETTER_AUTH_SECRET || "dev-secret-change-in-production",
  baseURL:
    process.env.BETTER_AUTH_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "http://localhost:3000",
});
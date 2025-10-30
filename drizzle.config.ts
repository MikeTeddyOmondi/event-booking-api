import type { Config } from "drizzle-kit";
import "dotenv/config";

export default {
  schema: "./src/db/schema.ts",
  out: "drizzle",
  dialect: "turso",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "file:event-booking-api.db",
    authToken: process.env.DATABASE_AUTH_TOKEN,
  },
} satisfies Config;

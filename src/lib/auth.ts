import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const dbUrl = process.env.DB_URL;
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

if (!googleClientId || !googleClientSecret) {
  throw new Error(
    "GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET are missing. Add them to .env and restart the server.",
  );
}

if (!dbUrl) {
  throw new Error(
    "DB_URL is missing. Add your MongoDB connection string to .env and restart the server.",
  );
}

// Next.js reloads this file every time you save in dev. Without this cache we
// would open a brand new MongoDB connection pool on each reload.
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

const client = globalForMongo.mongoClient ?? new MongoClient(dbUrl);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = client;
}

export const db = client.db("pizzanest_app_db");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  socialProviders: {
    google: {
      clientId: googleClientId,
      clientSecret: googleClientSecret,
    },
  },
  plugins: [jwt()],
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    },
  },

  user: {
    additionalFields: {
      // "customer" or "vendor". Picked on the sign up form.
      // Google sign ups send no role, so they fall back to "customer".
      role: {
        type: ["customer", "vendor", "admin"],
        required: true,
        defaultValue: "customer",
      },
      premium: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false, // security: যাতে কেউ API কল করে নিজেকে premium বানাতে না পারে
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // Anyone can send any role to the sign up API, so never trust it.
        // Only "vendor" is accepted; everything else becomes "customer".
        // This is what stops someone signing up as an admin.
        before: async (user) => {
          const role = user.role === "vendor" ? "vendor" : "customer";
          return { data: { ...user, role } };
        },
      },
    },
  },
});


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

// Reuse the MongoDB client across module initializations.
const globalForMongo = globalThis as unknown as {
  mongoClient?: MongoClient;
};

const client =
  globalForMongo.mongoClient ?? new MongoClient(dbUrl);

// Cache the client in both development and production.
globalForMongo.mongoClient = client;

// Use the existing PizzaNest database.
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
      maxAge: 7 * 24 * 60 * 60,
    },
  },

  user: {
    additionalFields: {
      role: {
        type: ["customer", "vendor", "admin"],
        required: true,
        defaultValue: "customer",
      },

      premium: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const role = user.role === "vendor" ? "vendor" : "customer";

          return {
            data: {
              ...user,
              role,
            },
          };
        },
      },
    },
  },
});

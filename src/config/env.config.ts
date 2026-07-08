/**
 * ENVIRONMENT CONFIGURATION
 * Centralized configuration from environment variables
 * All required vars are validated at startup
 */

// Validate required environment variables
const requiredEnvVars = ["JWT_SECRET", "DATABASE_URL"];
const missingVars = requiredEnvVars.filter((v) => !process.env[v]);
if (missingVars.length > 0) {
    throw new Error(
        `Missing required environment variables: ${missingVars.join(", ")}`,
    );
}

export const config = {
    // Environment
    nodeEnv: (process.env.NODE_ENV || "development") as
        | "development"
        | "production"
        | "test",
    isDevelopment: process.env.NODE_ENV === "development",
    isProduction: process.env.NODE_ENV === "production",
    isTest: process.env.NODE_ENV === "test",

    // Server
    port: parseInt(process.env.PORT || "3001", 10),
    host: process.env.HOST || "0.0.0.0",

    // JWT
    jwt: {
        secret: process.env.JWT_SECRET!,
        expiresIn: process.env.JWT_EXPIRES_IN || "1h",
        refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
        algorithm: "HS256",
    },

    // CORS
    cors: {
        origin: process.env.CORS_ORIGIN || "http://localhost:3000",
        credentials: true,
    },

    // Rate Limiting
    rateLimit: {
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "900000", 10), // 15 minutes
        maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "100", 10),
    },

    // Cookies
    cookies: {
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax" as const,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },

    // Database
    database: {
        url: process.env.DATABASE_URL!,
    },

    // Logging
    logging: {
        level:
            process.env.LOG_LEVEL ||
            (process.env.NODE_ENV === "production" ? "info" : "debug"),
    },

    // AI Service
    aiService: {
        url: process.env.AI_SERVICE_URL || "http://localhost:8000",
    },
} as const;

export type Config = typeof config;

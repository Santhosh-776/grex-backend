import express, { type Application } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import { globalRateLimit } from "./middlewares/rateLimit.middleware.js";
import { reqLogger } from "./middlewares/logger.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import v1Router from "./api/v1/index.js";
import { config } from "./config/env.config.js";
import passport from "./config/passport.js";

dotenv.config();

const app: Application = express();

// ============================================================================
// 1. SAFETY & SECURITY MIDDLEWARE
// ============================================================================
// Must come first to protect all routes
app.use(cors(config.cors));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());

// ============================================================================
// 2. RATE LIMITING MIDDLEWARE
// ============================================================================
app.use(globalRateLimit);

// ============================================================================
// 3. REQUEST LOGGING MIDDLEWARE
// ============================================================================
app.use(reqLogger);

// ============================================================================
// 4. HEALTH CHECK (before routes)
// ============================================================================
app.get("/health", (_req, res) => res.json({ status: "ok" }));

// ============================================================================
// 5. API ROUTES
// ============================================================================
app.use("/api/v1", v1Router);

// ============================================================================
// 6. 404 HANDLER (catches unmatched routes)
// ============================================================================
app.use((_req, res) => {
    res.status(404).json({
        success: false,
        message: "Endpoint not found",
    });
});

// ============================================================================
// 7. ERROR HANDLING MIDDLEWARE (MUST BE LAST)
// ============================================================================
// This catches all errors thrown in routes and middleware
app.use(errorHandler);

export default app;

import express, { type Application } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import { globalRateLimit } from "./middlewares/rateLimit.middleware.js";
import { reqLogger } from "./middlewares/logger.middleware.js";
import v1Router from "./api/v1/index.js";

dotenv.config();
const app: Application = express();
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(globalRateLimit);
app.use(reqLogger);
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/v1", v1Router);

export default app;

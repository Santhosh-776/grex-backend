import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { getDashboardOverviewService } from "../services/dashboard.services.js";
import { AppError } from "../utils/AppError.js";

export const getDashboardOverview = asyncHandler(async (req: Request, res: Response) => {
    const user = req.authUser;

    if (!user) {
        throw new AppError("Unauthorized", 401);
    }

    const data = await getDashboardOverviewService((user).id);

    sendResponse(res, 200, data, "Dashboard overview fetched successfully");
});

import type { Response } from "express";
import type { ApiSuccessResponse, ApiErrorResponse } from "../types/api.js";

/**
 * Standardized success response sender
 * Ensures all success responses follow the same contract
 */
export const sendResponse = <T>(
    res: Response,
    statusCode: number,
    data: T,
    message: string = "Success",
): Response => {
    const response: ApiSuccessResponse<T> = {
        success: true,
        message,
        data,
    };

    return res.status(statusCode).json(response);
};

/**
 * Standardized error response sender
 * Ensures all error responses follow the same contract
 */
export const sendErrorResponse = (
    res: Response,
    statusCode: number,
    message: string,
    code?: string,
    details?: Record<string, unknown>,
): Response => {
    const response: ApiErrorResponse = {
        success: false,
        message,
        ...(code && { code }),
        ...(details && { details }),
    };

    return res.status(statusCode).json(response);
};

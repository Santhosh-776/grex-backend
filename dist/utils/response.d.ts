import type { Response } from "express";
/**
 * Standardized success response sender
 * Ensures all success responses follow the same contract
 */
export declare const sendResponse: <T>(res: Response, statusCode: number, data: T, message?: string) => Response;
/**
 * Standardized error response sender
 * Ensures all error responses follow the same contract
 */
export declare const sendErrorResponse: (res: Response, statusCode: number, message: string, code?: string, details?: Record<string, unknown>) => Response;
//# sourceMappingURL=response.d.ts.map
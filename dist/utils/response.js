/**
 * Standardized success response sender
 * Ensures all success responses follow the same contract
 */
export const sendResponse = (res, statusCode, data, message = "Success") => {
    const response = {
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
export const sendErrorResponse = (res, statusCode, message, code, details) => {
    const response = {
        success: false,
        message,
        ...(code && { code }),
        ...(details && { details }),
    };
    return res.status(statusCode).json(response);
};
//# sourceMappingURL=response.js.map
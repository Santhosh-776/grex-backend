/**
 * ERROR HANDLING STANDARDS & PATTERNS
 *
 * All errors throughout the application must follow these patterns.
 */

import { AppError } from "./AppError.js";

// ============================================================================
// ERROR FACTORY FUNCTIONS
// ============================================================================

/**
 * Create authentication errors
 */
export const authErrors = {
    invalid_credentials: () => new AppError("Invalid email or password", 401),

    token_expired: () => new AppError("Authentication token has expired", 401),

    invalid_token: () => new AppError("Invalid or malformed token", 401),

    unauthorized: (message = "Unauthorized") => new AppError(message, 401),

    forbidden: (message = "Access denied") => new AppError(message, 403),
};

/**
 * Create validation errors
 */
export const validationErrors = {
    invalid_input: (field: string, reason: string) =>
        new AppError(`Invalid ${field}: ${reason}`, 400),

    missing_field: (field: string) =>
        new AppError(`Missing required field: ${field}`, 400),

    validation_error: (message: string) =>
        new AppError(`Validation error: ${message}`, 400),
};

/**
 * Create resource errors
 */
export const resourceErrors = {
    not_found: (resource: string, id?: string) =>
        new AppError(`${resource}${id ? ` (${id})` : ""} not found`, 404),

    duplicate: (field: string, value: string) =>
        new AppError(`${field} "${value}" already exists`, 409),

    conflict: (message: string) => new AppError(message, 409),

    already_exists: (resource: string) =>
        new AppError(`${resource} already exists`, 409),
};

/**
 * Create permission errors
 */
export const permissionErrors = {
    insufficient_role: (required: string) =>
        new AppError(`This action requires ${required} role`, 403),

    insufficient_permissions: (action: string) =>
        new AppError(`You don't have permission to ${action}`, 403),

    cannot_modify_self: (action: string) =>
        new AppError(`You cannot ${action} yourself`, 403),

    cannot_modify_owner: () =>
        new AppError("Cannot modify the team owner", 403),
};

/**
 * Create server errors
 */
export const serverErrors = {
    internal: (message = "Internal server error") => new AppError(message, 500),

    database: (message = "Database operation failed") =>
        new AppError(message, 500),

    service_unavailable: (service: string) =>
        new AppError(`${service} is temporarily unavailable`, 503),
};

// ============================================================================
// ERROR HANDLING IN SERVICES
// ============================================================================

/**
 * SERVICE PATTERN:
 *
 * export const myService = async (data) => {
 *   // Validate input
 *   if (!data.id) {
 *     throw validationErrors.missing_field("id");
 *   }
 *
 *   // Check existence
 *   const resource = await db.find(data.id);
 *   if (!resource) {
 *     throw resourceErrors.not_found("Resource", data.id);
 *   }
 *
 *   // Check permissions
 *   if (resource.userId !== data.userId) {
 *     throw permissionErrors.insufficient_permissions("access this resource");
 *   }
 *
 *   // Perform operation
 *   const result = await db.update(data.id, data);
 *   return result;
 * };
 */

// ============================================================================
// ERROR HANDLING IN CONTROLLERS
// ============================================================================

/**
 * CONTROLLER PATTERN:
 *
 * export const myController = asyncHandler(async (req, res) => {
 *   const userId = req.user?.id;
 *   if (!userId) {
 *     throw authErrors.unauthorized();
 *   }
 *
 *   const result = await myService({ ...req.body, userId });
 *   sendResponse(res, 200, result, "Success");
 * });
 *
 * The asyncHandler wrapper catches all errors and passes to error middleware.
 */

// ============================================================================
// ERROR MIDDLEWARE HANDLING
// ============================================================================

/**
 * The error middleware in middleware/error.middleware.ts will:
 *
 * 1. Catch all thrown AppError instances
 * 2. Log the error with appropriate level
 * 3. Return standardized error response with proper HTTP status
 * 4. In development: include stack trace for debugging
 * 5. In production: hide stack trace from client
 */

// ============================================================================

/**
 * ERROR HANDLING CHECKLIST
 *
 * ✅ Use AppError for all errors
 * ✅ Use error factory functions for consistency
 * ✅ Always provide meaningful error messages
 * ✅ Use appropriate HTTP status codes
 * ✅ Validate inputs before operations
 * ✅ Check resource existence before operations
 * ✅ Verify permissions before operations
 * ✅ Log errors with context (userId, resource, action)
 * ✅ Don't expose sensitive data in error messages
 * ✅ Never leak stack traces to production clients
 */

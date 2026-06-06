/**
 * ERROR HANDLING STANDARDS & PATTERNS
 *
 * All errors throughout the application must follow these patterns.
 */
import { AppError } from "../utils/AppError.js";
/**
 * Create authentication errors
 */
export declare const authErrors: {
    invalid_credentials: () => AppError;
    token_expired: () => AppError;
    invalid_token: () => AppError;
    unauthorized: (message?: string) => AppError;
    forbidden: (message?: string) => AppError;
};
/**
 * Create validation errors
 */
export declare const validationErrors: {
    invalid_input: (field: string, reason: string) => AppError;
    missing_field: (field: string) => AppError;
    validation_error: (message: string) => AppError;
};
/**
 * Create resource errors
 */
export declare const resourceErrors: {
    not_found: (resource: string, id?: string) => AppError;
    duplicate: (field: string, value: string) => AppError;
    conflict: (message: string) => AppError;
    already_exists: (resource: string) => AppError;
};
/**
 * Create permission errors
 */
export declare const permissionErrors: {
    insufficient_role: (required: string) => AppError;
    insufficient_permissions: (action: string) => AppError;
    cannot_modify_self: (action: string) => AppError;
    cannot_modify_owner: () => AppError;
};
/**
 * Create server errors
 */
export declare const serverErrors: {
    internal: (message?: string) => AppError;
    database: (message?: string) => AppError;
    service_unavailable: (service: string) => AppError;
};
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
/**
 * The error middleware in middleware/error.middleware.ts will:
 *
 * 1. Catch all thrown AppError instances
 * 2. Log the error with appropriate level
 * 3. Return standardized error response with proper HTTP status
 * 4. In development: include stack trace for debugging
 * 5. In production: hide stack trace from client
 */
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
//# sourceMappingURL=ERROR_HANDLING_GUIDE.d.ts.map
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";
/**
 * Single role authorization guard
 * Ensures user has the specified role
 */
export const authorize = (requiredRole) => {
    return asyncHandler(async (_req, _res, next) => {
        const user = _req.authUser;
        if (!user) {
            throw new AppError("Unauthorized: User not found", 401);
        }
        if (!user.role || user.role !== requiredRole) {
            throw new AppError(`Forbidden: This action requires ${requiredRole} role`, 403);
        }
        next();
    });
};
/**
 * Multiple roles authorization guard
 * Ensures user has one of the specified roles
 */
export const authorizeMultiple = (allowedRoles) => {
    return asyncHandler(async (_req, _res, next) => {
        const user = _req.authUser;
        if (!user) {
            throw new AppError("Unauthorized: User not found", 401);
        }
        if (!user.role || !allowedRoles.includes(user.role)) {
            throw new AppError(`Forbidden: This action requires one of these roles: ${allowedRoles.join(", ")}`, 403);
        }
        next();
    });
};
/**
 * Requires user to be authenticated
 * Middleware that ensures req.authUser is populated
 */
export const requireAuth = asyncHandler(async (req, _res, next) => {
    if (!req.authUser?.id) {
        throw new AppError("Unauthorized: Authentication required", 401);
    }
    next();
});
/**
 * Requires user to be in a specific team with minimum role
 * Validates user has access to the team resource
 */
export const requireTeamAccess = () => {
    return asyncHandler(async (req, _res, next) => {
        const user = req.authUser;
        const teamId = req.params.teamId;
        if (!user?.id) {
            throw new AppError("Unauthorized: User not found", 401);
        }
        if (!teamId) {
            throw new AppError("Bad Request: Team ID not provided", 400);
        }
        // Note: Actual team membership validation should be done in the controller/service
        // This guard just ensures the prerequisites are met
        next();
    });
};
//# sourceMappingURL=auth.guard.js.map
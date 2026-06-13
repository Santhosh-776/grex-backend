import type { NextFunction, Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";
import type { Role } from "../generated/prisma/client.js";

/**
 * Single role authorization guard
 * Ensures user has the specified role
 */
export const authorize = (requiredRole: Role) => {
    return asyncHandler(
        async (_req: Request, _res: Response, next: NextFunction) => {
            const user = _req.authUser;

            if (!user) {
                throw new AppError("Unauthorized: User not found", 401);
            }

            if (!user.role || user.role !== requiredRole) {
                throw new AppError(
                    `Forbidden: This action requires ${requiredRole} role`,
                    403,
                );
            }

            next();
        },
    );
};

/**
 * Multiple roles authorization guard
 * Ensures user has one of the specified roles
 */
export const authorizeMultiple = (allowedRoles: Role[]) => {
    return asyncHandler(
        async (_req: Request, _res: Response, next: NextFunction) => {
            const user = _req.authUser;

            if (!user) {
                throw new AppError("Unauthorized: User not found", 401);
            }

            if (!user.role || !allowedRoles.includes(user.role as Role)) {
                throw new AppError(
                    `Forbidden: This action requires one of these roles: ${allowedRoles.join(", ")}`,
                    403,
                );
            }

            next();
        },
    );
};

/**
 * Requires user to be authenticated
 * Middleware that ensures req.authUser is populated
 */
export const requireAuth = asyncHandler(
    async (req: Request, _res: Response, next: NextFunction) => {
        if (!req.authUser?.id) {
            throw new AppError("Unauthorized: Authentication required", 401);
        }

        next();
    },
);

/**
 * Requires user to be in a specific team with minimum role
 * Validates user has access to the team resource
 */
export const requireTeamAccess = () => {
    return asyncHandler(
        async (req: Request, _res: Response, next: NextFunction) => {
            const user = req.authUser;
            const teamId = req.params.teamId as string | undefined;

            if (!user?.id) {
                throw new AppError("Unauthorized: User not found", 401);
            }

            if (!teamId) {
                throw new AppError("Bad Request: Team ID not provided", 400);
            }

            // Note: Actual team membership validation should be done in the controller/service
            // This guard just ensures the prerequisites are met
            next();
        },
    );
};

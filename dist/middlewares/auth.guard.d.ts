import type { NextFunction, Request, Response } from "express";
import type { Role } from "../generated/prisma/client.js";
/**
 * Single role authorization guard
 * Ensures user has the specified role
 */
export declare const authorize: (requiredRole: Role) => (req: Request, res: Response, next: NextFunction) => void;
/**
 * Multiple roles authorization guard
 * Ensures user has one of the specified roles
 */
export declare const authorizeMultiple: (allowedRoles: Role[]) => (req: Request, res: Response, next: NextFunction) => void;
/**
 * Requires user to be authenticated
 * Middleware that ensures req.authUser is populated
 */
export declare const requireAuth: (req: Request, res: Response, next: NextFunction) => void;
/**
 * Requires user to be in a specific team with minimum role
 * Validates user has access to the team resource
 */
export declare const requireTeamAccess: () => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.guard.d.ts.map
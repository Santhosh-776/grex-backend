import type { Request, Response } from "express";
/**
 * Get all teams for current user
 */
export declare const getTeams: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * Create a new team
 */
export declare const createTeam: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * Delete a team
 */
export declare const deleteTeam: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * Generate an invite link for a team
 */
export declare const generateInviteLink: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * Accept an invite link and join a team
 */
export declare const acceptInviteLink: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * Remove a member from a team
 */
export declare const removeMember: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * Update a member's role
 */
export declare const updateMemberRole: (req: Request, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=team.controllers.d.ts.map
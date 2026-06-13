/**
 * Meeting Controllers
 *
 * HTTP request handlers for meeting endpoints.
 */
import type { Request, Response } from "express";
/**
 * POST /api/v1/teams/:teamId/meetings
 * Create a new meeting
 */
export declare const createMeeting: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * GET /api/v1/teams/:teamId/meetings
 * Get all meetings for a team
 */
export declare const getMeetings: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * GET /api/v1/meetings/:meetingId
 * Get a specific meeting
 */
export declare const getMeeting: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * PUT /api/v1/meetings/:meetingId
 * Update a meeting
 */
export declare const updateMeeting: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * DELETE /api/v1/meetings/:meetingId
 * Delete a meeting
 */
export declare const deleteMeeting: (req: Request, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=meeting.controllers.d.ts.map
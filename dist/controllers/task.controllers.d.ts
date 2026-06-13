import type { Request, Response } from "express";
/**
 * POST /api/v1/teams/:teamId/tasks
 * Create a new task
 */
export declare const createTask: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * GET /api/v1/teams/:teamId/tasks
 * Get all tasks for a team
 */
export declare const getTasks: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * PATCH /api/v1/teams/:teamId/tasks/:taskId
 * Update a task
 */
export declare const updateTask: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * PATCH /api/v1/teams/:teamId/tasks/:taskId/status
 * Update only task status
 */
export declare const updateTaskStatus: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * DELETE /api/v1/teams/:teamId/tasks/:taskId
 * Delete a task
 */
export declare const deleteTask: (req: Request, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=task.controllers.d.ts.map
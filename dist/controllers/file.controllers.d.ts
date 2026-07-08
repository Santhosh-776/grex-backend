import type { Request, Response } from "express";
/**
 * GET /api/v1/teams/:teamId/files
 */
export declare const getFiles: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * POST /api/v1/teams/:teamId/files
 */
export declare const uploadFile: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * DELETE /api/v1/teams/:teamId/files/:fileId
 */
export declare const deleteFile: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * PATCH /api/v1/teams/:teamId/files/:fileId/knowledge-base
 */
export declare const toggleKnowledgeBase: (req: Request, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=file.controllers.d.ts.map
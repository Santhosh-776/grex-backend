import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { authErrors } from "../utils/ERROR_HANDLING_GUIDE.js";
import {
    getFilesService,
    uploadFileService,
    deleteFileService,
    toggleKnowledgeBaseService,
} from "../services/fileServices.js";
import { broadcastTeamEvent } from "../websocket/socket-handler.js";

/**
 * GET /api/v1/teams/:teamId/files
 */
export const getFiles = asyncHandler(async (req: Request, res: Response) => {
    const teamId = req.params.teamId as string;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized("Authentication required");
    }

    const files = await getFilesService(teamId, userId);

    sendResponse(res, 200, files, "Files retrieved successfully");
});

/**
 * POST /api/v1/teams/:teamId/files
 */
export const uploadFile = asyncHandler(async (req: Request, res: Response) => {
    const teamId = req.params.teamId as string;
    const { name, type, size, url } = req.body;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized("Authentication required");
    }

    const file = await uploadFileService(teamId, userId, { name, type, size, url });

    // Broadcast file upload to the team
    broadcastTeamEvent(teamId, "file:uploaded", file);

    sendResponse(res, 201, file, "File uploaded successfully");
});

/**
 * DELETE /api/v1/teams/:teamId/files/:fileId
 */
export const deleteFile = asyncHandler(async (req: Request, res: Response) => {
    const teamId = req.params.teamId as string;
    const fileId = req.params.fileId as string;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized("Authentication required");
    }

    await deleteFileService(teamId, fileId, userId);

    // Broadcast file deletion to the team
    broadcastTeamEvent(teamId, "file:deleted", { fileId });

    sendResponse(res, 200, { fileId }, "File deleted successfully");
});

/**
 * PATCH /api/v1/teams/:teamId/files/:fileId/knowledge-base
 */
export const toggleKnowledgeBase = asyncHandler(async (req: Request, res: Response) => {
    const teamId = req.params.teamId as string;
    const fileId = req.params.fileId as string;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized("Authentication required");
    }

    const file = await toggleKnowledgeBaseService(teamId, fileId, userId);

    // Broadcast toggle status to the team
    broadcastTeamEvent(teamId, "file:kb-toggled", file);

    sendResponse(res, 200, file, "File knowledge base status toggled");
});

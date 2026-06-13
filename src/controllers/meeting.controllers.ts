/**
 * Meeting Controllers
 *
 * HTTP request handlers for meeting endpoints.
 */

import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { validationErrors, authErrors } from "../utils/ERROR_HANDLING_GUIDE.js";
import {
    createMeetingService,
    getMeetingsService,
    getMeetingService,
    updateMeetingService,
    deleteMeetingService,
} from "../services/meetingServices.js";
import {
    createMeetingSchema,
    updateMeetingSchema,
    getMeetingsQuerySchema,
} from "../validators/meeting.validator.js";

/**
 * POST /api/v1/teams/:teamId/meetings
 * Create a new meeting
 */
export const createMeeting = asyncHandler(
    async (req: Request, res: Response) => {
        const teamId = (Array.isArray(req.params.teamId)
            ? req.params.teamId[0]
            : req.params.teamId) as string;
        const userId = req.authUser?.id;

        if (!userId) {
            throw authErrors.unauthorized();
        }

        const validation = createMeetingSchema.safeParse({
            ...req.body,
            teamId,
        });

        if (!validation.success) {
            throw validationErrors.validation_error(
                validation.error.issues[0]?.message || "Invalid meeting data",
            );
        }

        const meeting = await createMeetingService(validation.data, userId);

        sendResponse(res, 201, meeting, "Meeting created successfully");
    },
);

/**
 * GET /api/v1/teams/:teamId/meetings
 * Get all meetings for a team
 */
export const getMeetings = asyncHandler(async (req: Request, res: Response) => {
    const teamId = (Array.isArray(req.params.teamId)
        ? req.params.teamId[0]
        : req.params.teamId) as string;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized();
    }

    const validation = getMeetingsQuerySchema.safeParse(req.query);

    if (!validation.success) {
        throw validationErrors.validation_error(
            validation.error.issues[0]?.message || "Invalid query parameters",
        );
    }

    const result = await getMeetingsService(teamId, userId, validation.data);

    sendResponse(res, 200, result, "Meetings retrieved successfully");
});

/**
 * GET /api/v1/meetings/:meetingId
 * Get a specific meeting
 */
export const getMeeting = asyncHandler(async (req: Request, res: Response) => {
    const meetingId = (Array.isArray(req.params.meetingId)
        ? req.params.meetingId[0]
        : req.params.meetingId) as string;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized();
    }

    const meeting = await getMeetingService(meetingId, userId);

    sendResponse(res, 200, meeting, "Meeting retrieved successfully");
});

/**
 * PUT /api/v1/meetings/:meetingId
 * Update a meeting
 */
export const updateMeeting = asyncHandler(
    async (req: Request, res: Response) => {
        const meetingId = (Array.isArray(req.params.meetingId)
            ? req.params.meetingId[0]
            : req.params.meetingId) as string;
        const userId = req.authUser?.id;

        if (!userId) {
            throw authErrors.unauthorized();
        }

        const validation = updateMeetingSchema.safeParse(req.body);

        if (!validation.success) {
            throw validationErrors.validation_error(
                validation.error.issues[0]?.message || "Invalid update data",
            );
        }

        const updated = await updateMeetingService(
            meetingId,
            userId,
            validation.data,
        );

        sendResponse(res, 200, updated, "Meeting updated successfully");
    },
);

/**
 * DELETE /api/v1/meetings/:meetingId
 * Delete a meeting
 */
export const deleteMeeting = asyncHandler(
    async (req: Request, res: Response) => {
        const meetingId = (Array.isArray(req.params.meetingId)
            ? req.params.meetingId[0]
            : req.params.meetingId) as string;
        const userId = req.authUser?.id;

        if (!userId) {
            throw authErrors.unauthorized();
        }

        await deleteMeetingService(meetingId, userId);

        sendResponse(res, 200, null, "Meeting deleted successfully");
    },
);

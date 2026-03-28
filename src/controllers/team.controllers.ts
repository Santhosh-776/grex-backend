import type { Request, Response } from "express";

import {
    createTeamService,
    getAllTeamsService,
    deleteTeamService,
    generateInviteLinkService,
    acceptInviteLinkService,
    removeMemberService,
    updateMemberRoleService,
} from "../services/teamServices.js";
import logger from "../utils/logger.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { AppError } from "../utils/AppError.js";

export const getTeams = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user?.id;

    if (!userId) {
        throw new AppError("Unauthorized", 401);
    }

    logger.info({ userId }, "Fetching teams for user");

    const teams = await getAllTeamsService(userId);

    sendResponse(res, 200, teams, "Teams fetched successfully");
});

export const createTeam = asyncHandler(async (req: Request, res: Response) => {
    const { name, description } = req.body;
    const createdBy = req.user?.id;

    if (!createdBy) {
        throw new AppError("Unauthorized", 401);
    }

    logger.info({ name, createdBy }, "Creating team");

    const team = await createTeamService({ name, description, createdBy });

    sendResponse(res, 201, team, "Team created successfully");
});

export const deleteTeam = asyncHandler(async (req: Request, res: Response) => {
    const teamId = req.params.teamId as string;
    const requestingUserId = req.user?.id;

    if (!requestingUserId) {
        throw new AppError("Unauthorized", 401);
    }

    logger.info({ teamId, requestingUserId }, "Deleting team");

    const result = await deleteTeamService(teamId, requestingUserId);

    sendResponse(res, 200, result, "Team deleted successfully");
});

export const generateInviteLink = asyncHandler(async (req: Request, res: Response) => {
    const teamId = req.params.teamId as string;
    const requestingUserId = req.user?.id;

    if (!requestingUserId) {
        throw new AppError("Unauthorized", 401);
    }

    logger.info({ teamId, requestingUserId }, "Generating invite link");

    const inviteUrl = await generateInviteLinkService(teamId, requestingUserId);

    sendResponse(res, 200, inviteUrl, "Invite link generated successfully");
});

export const acceptInviteLink = asyncHandler(async (req: Request, res: Response) => {
    const { token } = req.body;
    const userId = req.user?.id;

    if (!userId) {
        throw new AppError("Unauthorized", 401);
    }

    logger.info({ token, userId }, "Accepting invite link");

    const result = await acceptInviteLinkService(token, userId);

    sendResponse(res, 200, result, "Invite accepted successfully");
});

export const removeMember = asyncHandler(async (req: Request, res: Response) => {
    const teamId = req.params.teamId as string;
    const memberId = req.params.memberId as string;
    const requestingUserId = req.user?.id;

    if (!requestingUserId) {
        throw new AppError("Unauthorized", 401);
    }

    logger.info({ teamId, memberId, requestingUserId }, "Removing member");

    const result = await removeMemberService(teamId, memberId, requestingUserId);

    sendResponse(res, 200, result, "Member removed successfully");
});

export const updateMemberRole = asyncHandler(async (req: Request, res: Response) => {
    const teamId = req.params.teamId as string;
    const memberId = req.params.memberId as string;
    const { role } = req.body;
    const requestingUserId = req.user?.id;

    if (!requestingUserId) {
        throw new AppError("Unauthorized", 401);
    }

    logger.info({ teamId, memberId, role, requestingUserId }, "Updating member role");

    const updated = await updateMemberRoleService(teamId, memberId, role, requestingUserId);

    sendResponse(res, 200, updated, "Member role updated successfully");
});

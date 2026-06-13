import type { Request, Response } from "express";

import {
    createTeamService,
    getAllTeamsService,
    getTeamDetailsService,
    updateTeamService,
    deleteTeamService,
    generateInviteLinkService,
    getInviteDetailsService,
    acceptInviteLinkService,
    removeMemberService,
    updateMemberRoleService,
} from "../services/teamServices.js";
import logger from "../utils/logger.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { authErrors } from "../utils/ERROR_HANDLING_GUIDE.js";
import { broadcastTeamEvent } from "../websocket/socket-handler.js";



export const getTeams = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized();
    }

    logger.info({ userId }, "Fetching teams for user");

    const teams = await getAllTeamsService(userId);

    sendResponse(res, 200, teams, "Teams fetched successfully");
});




export const getTeamDetails = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.authUser?.id;
    const teamId = req.params.teamId as string;

    if (!userId) {
        throw authErrors.unauthorized();
    }

    logger.info({ userId, teamId }, "Fetching team details");

    const team = await getTeamDetailsService(teamId, userId);

    sendResponse(res, 200, team, "Team details fetched successfully");
});




export const createTeam = asyncHandler(async (req: Request, res: Response) => {
    const { name, description } = req.body;
    const createdBy = req.authUser?.id;

    if (!createdBy) {
        throw authErrors.unauthorized();
    }

    logger.info({ name, createdBy }, "Creating team");

    const team = await createTeamService({ name, description, createdBy });

    sendResponse(res, 201, team, "Team created successfully");
});



export const updateTeam = asyncHandler(async (req: Request, res: Response) => {
    const teamId = req.params.teamId as string;
    const { name, description } = req.body;
    const requestingUserId = req.authUser?.id;

    if (!requestingUserId) {
        throw authErrors.unauthorized();
    }

    logger.info({ teamId, requestingUserId }, "Updating team");

    const updatedTeam = await updateTeamService(
        teamId,
        { name, description },
        requestingUserId,
    );

    sendResponse(res, 200, updatedTeam, "Team updated successfully");
});


export const deleteTeam = asyncHandler(async (req: Request, res: Response) => {
    const teamId = req.params.teamId as string;
    const requestingUserId = req.authUser?.id;

    if (!requestingUserId) {
        throw authErrors.unauthorized();
    }

    logger.info({ teamId, requestingUserId }, "Deleting team");

    const result = await deleteTeamService(teamId, requestingUserId);

    sendResponse(res, 200, result, "Team deleted successfully");
});


export const generateInviteLink = asyncHandler(
    async (req: Request, res: Response) => {
        const teamId = req.params.teamId as string;
        const requestingUserId = req.authUser?.id;

        if (!requestingUserId) {
            throw authErrors.unauthorized();
        }

        logger.info({ teamId, requestingUserId }, "Generating invite link");

        const inviteData = await generateInviteLinkService(
            teamId,
            requestingUserId,
        );

        sendResponse(
            res,
            200,
            inviteData,
            "Invite link generated successfully",
        );
    },
);




export const getInviteDetails = asyncHandler(
    async (req: Request, res: Response) => {
        const token = req.params.token as string;

        logger.info({ token }, "Fetching invite details");

        const inviteData = await getInviteDetailsService(token);

        sendResponse(
            res,
            200,
            inviteData,
            "Invite details fetched successfully",
        );
    },
);




export const acceptInviteLink = asyncHandler(
    async (req: Request, res: Response) => {
        const { token } = req.body;
        const userId = req.authUser?.id;

        if (!userId) {
            throw authErrors.unauthorized();
        }

        logger.info({ userId }, "Accepting invite link");

        const result = await acceptInviteLinkService(token, userId);

        sendResponse(res, 200, result, "Invite accepted successfully");
    },
);



export const removeMember = asyncHandler(
    async (req: Request, res: Response) => {
        const teamId = req.params.teamId as string;
        const memberId = req.params.memberId as string;
        const requestingUserId = req.authUser?.id;

        if (!requestingUserId) {
            throw authErrors.unauthorized();
        }

        logger.info({ teamId, memberId, requestingUserId }, "Removing member");

        const result = await removeMemberService(
            teamId,
            memberId,
            requestingUserId,
        );

        // Broadcast member removed event
        broadcastTeamEvent(teamId, "members:changed", { memberId, type: "remove" });

        sendResponse(res, 200, result, "Member removed successfully");
    },
);




export const updateMemberRole = asyncHandler(
    async (req: Request, res: Response) => {
        const teamId = req.params.teamId as string;
        const memberId = req.params.memberId as string;
        const { role } = req.body;
        const requestingUserId = req.authUser?.id;

        if (!requestingUserId) {
            throw authErrors.unauthorized();
        }

        logger.info(
            { teamId, memberId, role, requestingUserId },
            "Updating member role",
        );

        const updated = await updateMemberRoleService(
            teamId,
            memberId,
            role,
            requestingUserId,
        );

        // Broadcast role updated event
        broadcastTeamEvent(teamId, "members:changed", { memberId, role, type: "role_update" });

        sendResponse(res, 200, updated, "Member role updated successfully");
    },
);

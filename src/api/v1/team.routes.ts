import { Router } from "express";

import {
    getTeams,
    createTeam,
    deleteTeam,
    generateInviteLink,
    acceptInviteLink,
    removeMember,
    updateMemberRole,
} from "../../controllers/team.controllers.js";
import {
    createMeeting,
    getMeetings,
    getMeeting,
    updateMeeting,
    deleteMeeting,
} from "../../controllers/meeting.controllers.js";
import { autheticate } from "../../middlewares/auth.middleware.js";
import { validateRequest } from "../../middlewares/validation.middleware.js";
import {
    createTeamSchema,
    updateRoleSchema,
    acceptInviteSchema,
} from "../../validators/team.validator.js";
import {
    createMeetingSchema,
    updateMeetingSchema,
} from "../../validators/meeting.validator.js";

const teamRouter = Router();

// All team routes require authentication
teamRouter.use(autheticate);

// Team CRUD
teamRouter.get("/", getTeams);
teamRouter.post("/", validateRequest(createTeamSchema), createTeam);
teamRouter.delete("/:teamId", deleteTeam);

// Invite
teamRouter.post("/:teamId/invite", generateInviteLink);
teamRouter.post(
    "/invite/accept",
    validateRequest(acceptInviteSchema),
    acceptInviteLink,
);

// Members
teamRouter.delete("/:teamId/members/:memberId", removeMember);
teamRouter.patch(
    "/:teamId/members/:memberId/role",
    validateRequest(updateRoleSchema),
    updateMemberRole,
);

// Meetings
teamRouter.post(
    "/:teamId/meetings",
    validateRequest(createMeetingSchema),
    createMeeting,
);
teamRouter.get("/:teamId/meetings", getMeetings);
teamRouter.get("/:meetingId", getMeeting);
teamRouter.put(
    "/:meetingId",
    validateRequest(updateMeetingSchema),
    updateMeeting,
);
teamRouter.delete("/:meetingId", deleteMeeting);

export default teamRouter;

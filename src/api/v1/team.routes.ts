import { Router } from "express";

import {
    getTeams,
    getTeamDetails,
    createTeam,
    updateTeam,
    deleteTeam,
    generateInviteLink,
    getInviteDetails,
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
import {
    createTask,
    getTasks,
    updateTask,
    updateTaskStatus,
    deleteTask,
} from "../../controllers/task.controllers.js";
import { autheticate } from "../../middlewares/auth.middleware.js";
import { validateRequest } from "../../middlewares/validation.middleware.js";
import {
    createTeamSchema,
    updateTeamSchema,
    updateRoleSchema,
    acceptInviteSchema,
} from "../../validators/team.validator.js";
import {
    createMeetingSchema,
    updateMeetingSchema,
} from "../../validators/meeting.validator.js";
import {
    getChannels,
    createChannel,
    getMessages,
    sendMessage,
    deleteMessage,
    togglePinMessage,
    toggleReaction,
    markMessagesRead,
} from "../../controllers/chat.controllers.js";
import {
    createChannelSchema,
    sendMessageSchema,
    toggleReactionSchema,
} from "../../validators/chat.validator.js";
import {
    getFiles,
    uploadFile,
    deleteFile,
    toggleKnowledgeBase,
} from "../../controllers/file.controllers.js";

const teamRouter = Router();

// All team routes require authentication
teamRouter.use(autheticate);

// Team CRUD
teamRouter.get("/", getTeams);
teamRouter.get("/:teamId", getTeamDetails);
teamRouter.post("/", validateRequest(createTeamSchema), createTeam);
teamRouter.patch("/:teamId", validateRequest(updateTeamSchema), updateTeam);
teamRouter.delete("/:teamId", deleteTeam);

// Invite
teamRouter.post("/:teamId/invite", generateInviteLink);
teamRouter.get("/invite/:token", getInviteDetails);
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

// Tasks
teamRouter.post("/:teamId/tasks", createTask);
teamRouter.get("/:teamId/tasks", getTasks);
teamRouter.patch("/:teamId/tasks/:taskId", updateTask);
teamRouter.patch("/:teamId/tasks/:taskId/status", updateTaskStatus);
teamRouter.delete("/:teamId/tasks/:taskId", deleteTask);

// Chat & Channels
teamRouter.get("/:teamId/channels", getChannels);
teamRouter.post("/:teamId/channels", validateRequest(createChannelSchema), createChannel);
teamRouter.get("/:teamId/channels/:channelId/messages", getMessages);
teamRouter.post("/:teamId/channels/:channelId/messages", validateRequest(sendMessageSchema), sendMessage);
teamRouter.post("/:teamId/channels/:channelId/messages/read", markMessagesRead);
teamRouter.delete("/:teamId/channels/:channelId/messages/:messageId", deleteMessage);
teamRouter.patch("/:teamId/channels/:channelId/messages/:messageId/pin", togglePinMessage);
teamRouter.post("/:teamId/channels/:channelId/messages/:messageId/reactions", validateRequest(toggleReactionSchema), toggleReaction);

// Files
teamRouter.get("/:teamId/files", getFiles);
teamRouter.post("/:teamId/files", uploadFile);
teamRouter.delete("/:teamId/files/:fileId", deleteFile);
teamRouter.patch("/:teamId/files/:fileId/knowledge-base", toggleKnowledgeBase);

export default teamRouter;

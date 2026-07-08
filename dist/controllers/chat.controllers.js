import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { authErrors } from "../utils/ERROR_HANDLING_GUIDE.js";
import { getChannelsService, createChannelService, getMessagesService, sendMessageService, deleteMessageService, togglePinMessageService, toggleReactionService, markMessagesReadService, } from "../services/chatServices.js";
import { broadcastTeamEvent } from "../websocket/socket-handler.js";
/**
 * GET /api/v1/teams/:teamId/channels
 */
export const getChannels = asyncHandler(async (req, res) => {
    const teamId = req.params.teamId;
    const userId = req.authUser?.id;
    if (!userId) {
        throw authErrors.unauthorized("Authentication required");
    }
    const channels = await getChannelsService(teamId, userId);
    sendResponse(res, 200, channels, "Channels retrieved successfully");
});
/**
 * POST /api/v1/teams/:teamId/channels
 */
export const createChannel = asyncHandler(async (req, res) => {
    const teamId = req.params.teamId;
    const { name } = req.body;
    const userId = req.authUser?.id;
    if (!userId) {
        throw authErrors.unauthorized("Authentication required");
    }
    const channel = await createChannelService(teamId, userId, name);
    // Optional: broadcast new channel creation
    broadcastTeamEvent(teamId, "channel:created", channel);
    sendResponse(res, 201, channel, "Channel created successfully");
});
/**
 * GET /api/v1/teams/:teamId/channels/:channelId/messages
 */
export const getMessages = asyncHandler(async (req, res) => {
    const teamId = req.params.teamId;
    const channelId = req.params.channelId;
    const userId = req.authUser?.id;
    if (!userId) {
        throw authErrors.unauthorized("Authentication required");
    }
    const messages = await getMessagesService(teamId, channelId, userId);
    sendResponse(res, 200, messages, "Messages retrieved successfully");
});
/**
 * POST /api/v1/teams/:teamId/channels/:channelId/messages
 */
export const sendMessage = asyncHandler(async (req, res) => {
    const teamId = req.params.teamId;
    const channelId = req.params.channelId;
    const { content, replyToId } = req.body;
    const userId = req.authUser?.id;
    if (!userId) {
        throw authErrors.unauthorized("Authentication required");
    }
    const message = await sendMessageService(teamId, channelId, userId, content, replyToId);
    // Broadcast the new message to the team
    broadcastTeamEvent(teamId, "chat:message", message);
    sendResponse(res, 201, message, "Message sent successfully");
});
export const deleteMessage = asyncHandler(async (req, res) => {
    const teamId = req.params.teamId;
    const channelId = req.params.channelId;
    const messageId = req.params.messageId;
    const userId = req.authUser?.id;
    if (!userId)
        throw authErrors.unauthorized("Authentication required");
    await deleteMessageService(teamId, channelId, messageId, userId);
    broadcastTeamEvent(teamId, "message:delete", { channelId, messageId });
    sendResponse(res, 200, { messageId }, "Message deleted successfully");
});
export const togglePinMessage = asyncHandler(async (req, res) => {
    const teamId = req.params.teamId;
    const channelId = req.params.channelId;
    const messageId = req.params.messageId;
    const userId = req.authUser?.id;
    if (!userId)
        throw authErrors.unauthorized("Authentication required");
    const message = await togglePinMessageService(teamId, channelId, messageId, userId);
    broadcastTeamEvent(teamId, "message:pin", message);
    sendResponse(res, 200, message, "Message pin toggled successfully");
});
export const toggleReaction = asyncHandler(async (req, res) => {
    const teamId = req.params.teamId;
    const channelId = req.params.channelId;
    const messageId = req.params.messageId;
    const { emoji } = req.body;
    const userId = req.authUser?.id;
    if (!userId)
        throw authErrors.unauthorized("Authentication required");
    const message = await toggleReactionService(teamId, channelId, messageId, userId, emoji);
    broadcastTeamEvent(teamId, "message:react", message);
    sendResponse(res, 200, message, "Reaction toggled successfully");
});
export const markMessagesRead = asyncHandler(async (req, res) => {
    const teamId = req.params.teamId;
    const channelId = req.params.channelId;
    const userId = req.authUser?.id;
    if (!userId)
        throw authErrors.unauthorized("Authentication required");
    const result = await markMessagesReadService(teamId, channelId, userId);
    if (result.messageIds.length > 0) {
        // Notify senders their messages have been seen
        broadcastTeamEvent(teamId, "message:seen", {
            channelId,
            userId,
            messageIds: result.messageIds,
        });
    }
    sendResponse(res, 200, result, "Messages marked as read");
});
//# sourceMappingURL=chat.controllers.js.map
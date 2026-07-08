import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/AppError.js";
import { authErrors, resourceErrors } from "../utils/ERROR_HANDLING_GUIDE.js";
import { sendUserNotificationEvent } from "../websocket/socket-handler.js";
const verifyMembership = async (userId, teamId) => {
    const membership = await prisma.teamMember.findUnique({
        where: {
            userId_teamId: { userId, teamId },
        },
    });
    if (!membership) {
        throw authErrors.forbidden("You must be a member of this team to access its chat.");
    }
    return membership;
};
export const getChannelsService = async (teamId, userId) => {
    await verifyMembership(userId, teamId);
    const channels = await prisma.channel.findMany({
        where: { teamId },
        orderBy: { name: "asc" },
    });
    // Automatically create a "general" channel if none exists
    if (channels.length === 0) {
        const generalChannel = await prisma.channel.create({
            data: {
                name: "general",
                teamId,
            },
        });
        return [generalChannel];
    }
    return channels;
};
export const createChannelService = async (teamId, userId, name) => {
    await verifyMembership(userId, teamId);
    // Check if channel already exists
    const existingChannel = await prisma.channel.findUnique({
        where: {
            teamId_name: { teamId, name },
        },
    });
    if (existingChannel) {
        throw resourceErrors.duplicate("Channel name", name);
    }
    const newChannel = await prisma.channel.create({
        data: {
            name,
            teamId,
        },
    });
    return newChannel;
};
export const getMessagesService = async (teamId, channelId, userId) => {
    await verifyMembership(userId, teamId);
    // Verify channel belongs to team
    const channel = await prisma.channel.findUnique({
        where: { id: channelId },
    });
    if (!channel || channel.teamId !== teamId) {
        throw resourceErrors.not_found("Channel", channelId);
    }
    const messages = await prisma.message.findMany({
        where: { channelId },
        include: {
            sender: {
                select: {
                    id: true,
                    name: true,
                    profileImage: true,
                },
            },
            reactions: true,
            reads: { select: { userId: true } },
            replyTo: {
                include: {
                    sender: {
                        select: { id: true, name: true }
                    }
                }
            }
        },
        orderBy: { createdAt: "asc" },
    });
    return messages;
};
export const sendMessageService = async (teamId, channelId, userId, content, replyToId) => {
    await verifyMembership(userId, teamId);
    const channel = await prisma.channel.findUnique({
        where: { id: channelId },
    });
    if (!channel || channel.teamId !== teamId) {
        throw resourceErrors.not_found("Channel", channelId);
    }
    const newMessage = await prisma.message.create({
        data: {
            content,
            channelId,
            userId,
            ...(replyToId ? { replyToId } : {}),
        },
        include: {
            sender: {
                select: {
                    id: true,
                    name: true,
                    profileImage: true,
                },
            },
            reactions: true,
            reads: { select: { userId: true } },
            replyTo: {
                include: {
                    sender: {
                        select: { id: true, name: true }
                    }
                }
            }
        },
    });
    // Scan for mentions and notify users
    try {
        const members = await prisma.teamMember.findMany({
            where: { teamId },
            include: { user: true },
        });
        const mentionedMembers = members.filter(member => {
            if (member.userId === userId)
                return false;
            const userName = member.user.name;
            const escName = userName.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
            const regex = new RegExp(`@${escName}\\b`, 'i');
            const firstName = userName.split(' ')[0] || "";
            if (!firstName)
                return regex.test(content);
            const escFirstName = firstName.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
            const firstRegex = new RegExp(`@${escFirstName}\\b`, 'i');
            return regex.test(content) || firstRegex.test(content);
        });
        for (const member of mentionedMembers) {
            const notification = await prisma.notification.create({
                data: {
                    userId: member.userId,
                    type: "MENTION",
                    content: `${newMessage.sender?.name || "Someone"} mentioned you in #${channel.name}`,
                    teamId,
                    messageId: newMessage.id,
                },
            });
            sendUserNotificationEvent(member.userId, "notification:new", notification);
        }
    }
    catch (err) {
        console.error("Failed to process mention notifications:", err);
    }
    return newMessage;
};
export const deleteMessageService = async (teamId, channelId, messageId, userId) => {
    await verifyMembership(userId, teamId);
    const message = await prisma.message.findUnique({
        where: { id: messageId },
    });
    if (!message || message.channelId !== channelId) {
        throw resourceErrors.not_found("Message", messageId);
    }
    if (message.userId !== userId) {
        throw authErrors.forbidden("You can only delete your own messages");
    }
    await prisma.message.delete({
        where: { id: messageId },
    });
    return messageId;
};
export const togglePinMessageService = async (teamId, channelId, messageId, userId) => {
    await verifyMembership(userId, teamId);
    const message = await prisma.message.findUnique({
        where: { id: messageId },
    });
    if (!message || message.channelId !== channelId) {
        throw resourceErrors.not_found("Message", messageId);
    }
    const updatedMessage = await prisma.message.update({
        where: { id: messageId },
        data: { isPinned: !message.isPinned },
        include: {
            sender: {
                select: { id: true, name: true, profileImage: true },
            },
            reactions: true,
            replyTo: {
                include: { sender: { select: { id: true, name: true } } }
            }
        }
    });
    return updatedMessage;
};
export const toggleReactionService = async (teamId, channelId, messageId, userId, emoji) => {
    await verifyMembership(userId, teamId);
    const message = await prisma.message.findUnique({
        where: { id: messageId },
    });
    if (!message || message.channelId !== channelId) {
        throw resourceErrors.not_found("Message", messageId);
    }
    // Find any existing reaction from this user on this message (regardless of emoji)
    const existingReaction = await prisma.reaction.findFirst({
        where: { messageId, userId }
    });
    const isSameEmoji = existingReaction?.emoji === emoji;
    if (existingReaction) {
        // Always remove the user's previous reaction
        await prisma.reaction.delete({
            where: { id: existingReaction.id }
        });
    }
    // Add the new emoji only if it's different from what they had (same = toggle off)
    if (!isSameEmoji) {
        await prisma.reaction.create({
            data: { messageId, userId, emoji }
        });
    }
    const updatedMessage = await prisma.message.findUnique({
        where: { id: messageId },
        include: {
            sender: {
                select: { id: true, name: true, profileImage: true },
            },
            reactions: true,
            replyTo: {
                include: { sender: { select: { id: true, name: true } } }
            }
        }
    });
    return updatedMessage;
};
export const markMessagesReadService = async (teamId, channelId, userId) => {
    await verifyMembership(userId, teamId);
    // Get IDs of messages in this channel that were NOT sent by this user and not yet read
    const unreadMessages = await prisma.message.findMany({
        where: {
            channelId,
            userId: { not: userId }, // don't mark your own messages
            reads: { none: { userId } },
        },
        select: { id: true },
    });
    if (unreadMessages.length === 0) {
        return { count: 0, messageIds: [] };
    }
    await prisma.messageRead.createMany({
        data: unreadMessages.map((m) => ({ messageId: m.id, userId })),
        skipDuplicates: true,
    });
    return {
        count: unreadMessages.length,
        messageIds: unreadMessages.map((m) => m.id),
    };
};
//# sourceMappingURL=chatServices.js.map
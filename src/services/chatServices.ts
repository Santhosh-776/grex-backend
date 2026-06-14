import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/AppError.js";
import { authErrors, resourceErrors } from "../utils/ERROR_HANDLING_GUIDE.js";

const verifyMembership = async (userId: string, teamId: string) => {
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

export const getChannelsService = async (teamId: string, userId: string) => {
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

export const createChannelService = async (teamId: string, userId: string, name: string) => {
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

export const getMessagesService = async (teamId: string, channelId: string, userId: string) => {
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

export const sendMessageService = async (teamId: string, channelId: string, userId: string, content: string, replyToId?: string) => {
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
            replyTo: {
                include: {
                    sender: {
                        select: { id: true, name: true }
                    }
                }
            }
        },
    });

    return newMessage;
};

export const deleteMessageService = async (teamId: string, channelId: string, messageId: string, userId: string) => {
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

export const togglePinMessageService = async (teamId: string, channelId: string, messageId: string, userId: string) => {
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

export const toggleReactionService = async (teamId: string, channelId: string, messageId: string, userId: string, emoji: string) => {
    await verifyMembership(userId, teamId);

    const message = await prisma.message.findUnique({
        where: { id: messageId },
    });

    if (!message || message.channelId !== channelId) {
        throw resourceErrors.not_found("Message", messageId);
    }

    const existingReaction = await prisma.reaction.findUnique({
        where: {
            messageId_userId_emoji: {
                messageId,
                userId,
                emoji
            }
        }
    });

    if (existingReaction) {
        await prisma.reaction.delete({
            where: { id: existingReaction.id }
        });
    } else {
        await prisma.reaction.create({
            data: {
                messageId,
                userId,
                emoji
            }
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

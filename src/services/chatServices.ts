import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/AppError.js";
import { authErrors, resourceErrors } from "../utils/ERROR_HANDLING_GUIDE.js";
import { sendUserNotificationEvent } from "../websocket/socket-handler.js";
import { config } from "../config/env.config.js";
import logger from "../utils/logger.js";

// Helper function to query the FastAPI AI Chat service
const callAiServiceChat = async (message: string, teamId: string, channelId: string, userId: string) => {
    try {
        const response = await fetch(`${config.aiService.url}/api/v1/chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                message,
                team_id: teamId,
                session_id: `${userId}_${teamId}`, // Unique session scoped per user-team pair
            }),
        });

        if (!response.ok) {
            logger.error(`AI Chat request failed: ${response.statusText}`);
            return;
        }

        const data = (await response.json()) as { response: string };
        const aiResponseText = data.response;

        // Save AI response to DB scoped to this user and channel
        const aiMessage = await prisma.message.create({
            data: {
                content: aiResponseText,
                channelId,
                userId, // Owned by the querying user in their private thread
                isAiResponse: true,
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
            },
        });

        // Emit the AI response back to the user's private WebSocket connection
        sendUserNotificationEvent(userId, "chat:message", aiMessage);

    } catch (err: any) {
        logger.error(`Failed to connect to AI Service for chat response: ${err.message}`);

        try {
            // Save a fallback error message in the chat thread
            const errorMessage = await prisma.message.create({
                data: {
                    content: "Sorry, I encountered an error connecting to the AI service. Please try again shortly.",
                    channelId,
                    userId,
                    isAiResponse: true,
                },
                include: {
                    sender: {
                        select: { id: true, name: true, profileImage: true },
                    },
                    reactions: true,
                    reads: { select: { userId: true } },
                },
            });
            sendUserNotificationEvent(userId, "chat:message", errorMessage);
        } catch (e: any) {
            logger.error(`Failed to create fallback chat error message: ${e.message}`);
        }
    }
};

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

    const dbChannels = await prisma.channel.findMany({
        where: { teamId },
        orderBy: { name: "asc" },
    });

    // Automatically create a "general" channel if none exists
    if (dbChannels.length === 0) {
        const generalChannel = await prisma.channel.create({
            data: {
                name: "general",
                teamId,
            },
        });
        dbChannels.push(generalChannel);
    }

    // Ensure AI channel exists in the database
    let aiChannel = dbChannels.find((c) => c.name === "AI");
    if (!aiChannel) {
        aiChannel = await prisma.channel.create({
            data: {
                name: "AI",
                teamId,
            },
        });
        dbChannels.push(aiChannel);
        dbChannels.sort((a, b) => a.name.localeCompare(b.name));
    }

    return dbChannels;
};

export const createChannelService = async (teamId: string, userId: string, name: string) => {
    await verifyMembership(userId, teamId);

    if (name.toUpperCase() === "AI") {
        throw authErrors.forbidden("The channel name 'AI' is reserved.");
    }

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

    const isAiChannel = channel.name === "AI";

    const messages = await prisma.message.findMany({
        where: {
            channelId,
            ...(isAiChannel ? { userId } : {})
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

    const isAiChannel = channel.name === "AI";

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

    // If it's the AI channel, trigger the FastAPI chat graph asynchronously
    if (isAiChannel) {
        callAiServiceChat(content, teamId, channelId, userId).catch((err) =>
            logger.error(`Async error invoking AI service chat: ${err.message}`)
        );
    } else {
        // Scan for mentions and notify users (only in standard channels)
        try {
            const members = await prisma.teamMember.findMany({
                where: { teamId },
                include: { user: true },
            });

            const mentionedMembers = members.filter(member => {
                if (member.userId === userId) return false;

                const userName = member.user.name;
                const escName = userName.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
                const regex = new RegExp(`@${escName}\\b`, 'i');

                const firstName = userName.split(' ')[0] || "";
                if (!firstName) return regex.test(content);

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
        } catch (err: any) {
            console.error("Failed to process mention notifications:", err);
        }
    }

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

export const markMessagesReadService = async (teamId: string, channelId: string, userId: string) => {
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
        return { count: 0, messageIds: [] as string[] };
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

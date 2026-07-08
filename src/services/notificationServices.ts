/**
 * Notification Services
 *
 * Business logic for notification operations.
 * All functions throw AppError on validation failures.
 */

import { prisma } from "../utils/prisma.js";
import {
    validationErrors,
    resourceErrors,
    serverErrors,
} from "../utils/ERROR_HANDLING_GUIDE.js";
import logger from "../utils/logger.js";
import type {
    ListNotificationsQuery,
    MarkAsReadInput,
    BulkDeleteInput,
    ClearReadInput,
} from "../validators/notification.validator.js";

/**
 * Get User Notifications
 *
 * @param userId - User ID
 * @param query - Pagination and filtering options
 * @returns Paginated notifications list
 */
export async function getNotificationsService(
    userId: string,
    query: ListNotificationsQuery,
) {
    logger.info({
        msg: "Fetching notifications",
        userId,
        page: query.page,
        unreadOnly: query.unreadOnly,
    });

    const skip = (query.page - 1) * query.pageSize;

    // Build where clause
    const where: any = { userId };
    if (query.unreadOnly) {
        where.isRead = false;
    }
    if (query.type) {
        where.type = query.type;
    }

    try {
        const [notifications, total] = await Promise.all([
            prisma.notification.findMany({
                where,
                skip,
                take: query.pageSize,
                orderBy: { createdAt: "desc" },
                include: {
                    meeting: {
                        select: {
                            id: true,
                            title: true,
                        },
                    },
                    task: {
                        select: {
                            id: true,
                            title: true,
                        },
                    },
                    message: {
                        select: {
                            id: true,
                            content: true,
                            channelId: true,
                            channel: {
                                select: {
                                    name: true,
                                    teamId: true,
                                },
                            },
                            sender: {
                                select: {
                                    name: true,
                                    profileImage: true,
                                },
                            },
                        },
                    },
                },
            }),
            prisma.notification.count({ where }),
        ]);

        return {
            data: notifications,
            pagination: {
                total,
                page: query.page,
                pageSize: query.pageSize,
                totalPages: Math.ceil(total / query.pageSize),
            },
        };
    } catch (error) {
        throw serverErrors.internal("Failed to fetch notifications");
    }
}

/**
 * Get Single Notification
 *
 * @param notificationId - Notification ID
 * @param userId - User ID (for authorization)
 * @returns Notification details
 */
export async function getNotificationService(
    notificationId: string,
    userId: string,
) {
    logger.info({
        msg: "Fetching notification",
        notificationId,
        userId,
    });

    const notification = await prisma.notification.findUnique({
        where: { id: notificationId },
        include: {
            meeting: true,
            task: true,
            team: true,
        },
    });

    if (!notification) {
        throw resourceErrors.not_found("Notification not found");
    }

    // Verify ownership
    if (notification.userId !== userId) {
        throw resourceErrors.not_found("Notification not found");
    }

    return notification;
}

/**
 * Mark Notifications As Read
 *
 * @param userId - User ID
 * @param input - Notification IDs to mark as read
 * @returns Count of updated notifications
 */
export async function markAsReadService(
    userId: string,
    input: MarkAsReadInput,
) {
    logger.info({
        msg: "Marking notifications as read",
        userId,
        count: input.notificationIds.length,
    });

    try {
        const result = await prisma.notification.updateMany({
            where: {
                id: { in: input.notificationIds },
                userId, // Ensure user owns these notifications
            },
            data: { isRead: true },
        });

        logger.info({
            msg: "Notifications marked as read",
            userId,
            updatedCount: result.count,
        });

        return { count: result.count };
    } catch (error) {
        throw serverErrors.internal("Failed to mark notifications as read");
    }
}

/**
 * Mark All Notifications As Read
 *
 * @param userId - User ID
 * @returns Count of updated notifications
 */
export async function markAllAsReadService(userId: string) {
    logger.info({
        msg: "Marking all notifications as read",
        userId,
    });

    try {
        const result = await prisma.notification.updateMany({
            where: {
                userId,
                isRead: false,
            },
            data: { isRead: true },
        });

        logger.info({
            msg: "All notifications marked as read",
            userId,
            updatedCount: result.count,
        });

        return { count: result.count };
    } catch (error) {
        throw serverErrors.internal("Failed to mark all notifications as read");
    }
}

/**
 * Delete Notifications
 *
 * @param userId - User ID
 * @param input - Notification IDs to delete
 * @returns Count of deleted notifications
 */
export async function deleteNotificationsService(
    userId: string,
    input: BulkDeleteInput,
) {
    logger.info({
        msg: "Deleting notifications",
        userId,
        count: input.notificationIds.length,
    });

    try {
        const result = await prisma.notification.deleteMany({
            where: {
                id: { in: input.notificationIds },
                userId, // Ensure user owns these notifications
            },
        });

        logger.info({
            msg: "Notifications deleted",
            userId,
            deletedCount: result.count,
        });

        return { count: result.count };
    } catch (error) {
        throw serverErrors.internal("Failed to delete notifications");
    }
}

/**
 * Clear Old Read Notifications
 *
 * @param userId - User ID
 * @param input - Options for clearing
 * @returns Count of deleted notifications
 */
export async function clearReadNotificationsService(
    userId: string,
    input: ClearReadInput,
) {
    logger.info({
        msg: "Clearing old read notifications",
        userId,
        olderThanDays: input.olderThanDays,
    });

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - input.olderThanDays);

    try {
        const result = await prisma.notification.deleteMany({
            where: {
                userId,
                isRead: true,
                createdAt: { lt: cutoffDate },
            },
        });

        logger.info({
            msg: "Old read notifications cleared",
            userId,
            deletedCount: result.count,
            cutoffDate,
        });

        return { count: result.count };
    } catch (error) {
        throw serverErrors.internal("Failed to clear read notifications");
    }
}

/**
 * Get Unread Notification Count
 *
 * @param userId - User ID
 * @returns Count of unread notifications
 */
export async function getUnreadCountService(userId: string) {
    logger.info({
        msg: "Fetching unread notification count",
        userId,
    });

    try {
        const count = await prisma.notification.count({
            where: {
                userId,
                isRead: false,
            },
        });

        return { unreadCount: count };
    } catch (error) {
        throw serverErrors.internal("Failed to fetch unread count");
    }
}

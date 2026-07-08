/**
 * Notification Services
 *
 * Business logic for notification operations.
 * All functions throw AppError on validation failures.
 */
import type { ListNotificationsQuery, MarkAsReadInput, BulkDeleteInput, ClearReadInput } from "../validators/notification.validator.js";
/**
 * Get User Notifications
 *
 * @param userId - User ID
 * @param query - Pagination and filtering options
 * @returns Paginated notifications list
 */
export declare function getNotificationsService(userId: string, query: ListNotificationsQuery): Promise<{
    data: ({
        message: {
            id: string;
            sender: {
                name: string;
                profileImage: string | null;
            } | null;
            channel: {
                name: string;
                teamId: string;
            };
            channelId: string;
            content: string;
        } | null;
        meeting: {
            id: string;
            title: string;
        } | null;
        task: {
            id: string;
            title: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        messageId: string | null;
        type: import("../generated/prisma/enums.js").NotificationType;
        teamId: string | null;
        meetingId: string | null;
        taskId: string | null;
        content: string;
        isRead: boolean;
    })[];
    pagination: {
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
}>;
/**
 * Get Single Notification
 *
 * @param notificationId - Notification ID
 * @param userId - User ID (for authorization)
 * @returns Notification details
 */
export declare function getNotificationService(notificationId: string, userId: string): Promise<{
    team: {
        name: string;
        id: string;
        createdAt: Date;
        userId: string;
        description: string | null;
    } | null;
    meeting: {
        id: string;
        userId: string;
        title: string;
        description: string | null;
        teamId: string;
        scheduledAt: Date;
        status: import("../generated/prisma/enums.js").Status;
    } | null;
    task: {
        id: string;
        userId: string;
        priority: import("../generated/prisma/enums.js").TaskPriority;
        title: string;
        description: string | null;
        teamId: string;
        status: import("../generated/prisma/enums.js").TaskStatus;
        dueDate: Date;
    } | null;
} & {
    id: string;
    createdAt: Date;
    userId: string;
    messageId: string | null;
    type: import("../generated/prisma/enums.js").NotificationType;
    teamId: string | null;
    meetingId: string | null;
    taskId: string | null;
    content: string;
    isRead: boolean;
}>;
/**
 * Mark Notifications As Read
 *
 * @param userId - User ID
 * @param input - Notification IDs to mark as read
 * @returns Count of updated notifications
 */
export declare function markAsReadService(userId: string, input: MarkAsReadInput): Promise<{
    count: number;
}>;
/**
 * Mark All Notifications As Read
 *
 * @param userId - User ID
 * @returns Count of updated notifications
 */
export declare function markAllAsReadService(userId: string): Promise<{
    count: number;
}>;
/**
 * Delete Notifications
 *
 * @param userId - User ID
 * @param input - Notification IDs to delete
 * @returns Count of deleted notifications
 */
export declare function deleteNotificationsService(userId: string, input: BulkDeleteInput): Promise<{
    count: number;
}>;
/**
 * Clear Old Read Notifications
 *
 * @param userId - User ID
 * @param input - Options for clearing
 * @returns Count of deleted notifications
 */
export declare function clearReadNotificationsService(userId: string, input: ClearReadInput): Promise<{
    count: number;
}>;
/**
 * Get Unread Notification Count
 *
 * @param userId - User ID
 * @returns Count of unread notifications
 */
export declare function getUnreadCountService(userId: string): Promise<{
    unreadCount: number;
}>;
//# sourceMappingURL=notificationServices.d.ts.map
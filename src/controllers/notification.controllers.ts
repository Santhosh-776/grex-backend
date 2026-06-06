/**
 * Notification Controllers
 *
 * HTTP request handlers for notification endpoints.
 */

import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { validationErrors, authErrors } from "../utils/ERROR_HANDLING_GUIDE.js";
import {
    getNotificationsService,
    getNotificationService,
    markAsReadService,
    markAllAsReadService,
    deleteNotificationsService,
    clearReadNotificationsService,
    getUnreadCountService,
} from "../services/notificationServices.js";
import {
    listNotificationsSchema,
    markAsReadSchema,
    bulkDeleteSchema,
    clearReadSchema,
} from "../validators/notification.validator.js";

/**
 * GET /api/v1/notifications
 * Get user notifications with pagination and filtering
 */
export const getNotifications = asyncHandler(
    async (req: Request, res: Response) => {
        const userId = req.user?.id;

        if (!userId) {
            throw authErrors.unauthorized();
        }

        const validation = listNotificationsSchema.safeParse(req.query);

        if (!validation.success) {
            throw validationErrors.validation_error(
                validation.error.issues[0]?.message ||
                    "Invalid query parameters",
            );
        }

        const result = await getNotificationsService(userId, validation.data);

        sendResponse(res, 200, result, "Notifications retrieved successfully");
    },
);

/**
 * GET /api/v1/notifications/:notificationId
 * Get a specific notification
 */
export const getNotification = asyncHandler(
    async (req: Request, res: Response) => {
        const notificationId = Array.isArray(req.params.notificationId)
            ? req.params.notificationId[0]
            : req.params.notificationId;
        const userId = req.user?.id;

        if (!userId) {
            throw authErrors.unauthorized();
        }

        const notification = await getNotificationService(
            notificationId,
            userId,
        );

        sendResponse(
            res,
            200,
            notification,
            "Notification retrieved successfully",
        );
    },
);

/**
 * PATCH /api/v1/notifications/read
 * Mark specific notifications as read
 */
export const markAsRead = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user?.id;

    if (!userId) {
        throw authErrors.unauthorized();
    }

    const validation = markAsReadSchema.safeParse(req.body);

    if (!validation.success) {
        throw validationErrors.validation_error(
            validation.error.issues[0]?.message || "Invalid request data",
        );
    }

    const result = await markAsReadService(userId, validation.data);

    sendResponse(
        res,
        200,
        result,
        `${result.count} notification(s) marked as read`,
    );
});

/**
 * PATCH /api/v1/notifications/read-all
 * Mark all notifications as read
 */
export const markAllAsRead = asyncHandler(
    async (req: Request, res: Response) => {
        const userId = req.user?.id;

        if (!userId) {
            throw authErrors.unauthorized();
        }

        const result = await markAllAsReadService(userId);

        sendResponse(
            res,
            200,
            result,
            `${result.count} notification(s) marked as read`,
        );
    },
);

/**
 * DELETE /api/v1/notifications/bulk
 * Delete multiple notifications
 */
export const deleteNotifications = asyncHandler(
    async (req: Request, res: Response) => {
        const userId = req.user?.id;

        if (!userId) {
            throw authErrors.unauthorized();
        }

        const validation = bulkDeleteSchema.safeParse(req.body);

        if (!validation.success) {
            throw validationErrors.validation_error(
                validation.error.issues[0]?.message || "Invalid request data",
            );
        }

        const result = await deleteNotificationsService(
            userId,
            validation.data,
        );

        sendResponse(
            res,
            200,
            result,
            `${result.count} notification(s) deleted`,
        );
    },
);

/**
 * DELETE /api/v1/notifications/clear-old
 * Clear old read notifications
 */
export const clearOldNotifications = asyncHandler(
    async (req: Request, res: Response) => {
        const userId = req.user?.id;

        if (!userId) {
            throw authErrors.unauthorized();
        }

        const validation = clearReadSchema.safeParse(req.body);

        if (!validation.success) {
            throw validationErrors.validation_error(
                validation.error.issues[0]?.message || "Invalid request data",
            );
        }

        const result = await clearReadNotificationsService(
            userId,
            validation.data,
        );

        sendResponse(
            res,
            200,
            result,
            `${result.count} old notification(s) cleared`,
        );
    },
);

/**
 * GET /api/v1/notifications/unread/count
 * Get count of unread notifications
 */
export const getUnreadCount = asyncHandler(
    async (req: Request, res: Response) => {
        const userId = req.user?.id;

        if (!userId) {
            throw authErrors.unauthorized();
        }

        const result = await getUnreadCountService(userId);

        sendResponse(res, 200, result, "Unread count retrieved successfully");
    },
);

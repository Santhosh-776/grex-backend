/**
 * Notification Routes
 *
 * REST API endpoints for notification operations.
 */

import { Router } from "express";
import {
    getNotifications,
    getNotification,
    markAsRead,
    markAllAsRead,
    deleteNotifications,
    clearOldNotifications,
    getUnreadCount,
} from "../../controllers/notification.controllers.js";
import { autheticate } from "../../middlewares/auth.middleware.js";
import { validateRequest } from "../../middlewares/validation.middleware.js";
import {
    markAsReadSchema,
    bulkDeleteSchema,
    clearReadSchema,
} from "../../validators/notification.validator.js";

const notificationRouter = Router();

// All notification routes require authentication
notificationRouter.use(autheticate);

// List and read operations
notificationRouter.get("/", getNotifications);
notificationRouter.get("/unread/count", getUnreadCount);
notificationRouter.get("/:notificationId", getNotification);

// Batch operations
notificationRouter.patch(
    "/read",
    validateRequest(markAsReadSchema),
    markAsRead,
);
notificationRouter.patch("/read-all", markAllAsRead);
notificationRouter.delete(
    "/bulk",
    validateRequest(bulkDeleteSchema),
    deleteNotifications,
);
notificationRouter.delete(
    "/clear-old",
    validateRequest(clearReadSchema),
    clearOldNotifications,
);

export default notificationRouter;

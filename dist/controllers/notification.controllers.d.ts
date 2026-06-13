/**
 * Notification Controllers
 *
 * HTTP request handlers for notification endpoints.
 */
import type { Request, Response } from "express";
/**
 * GET /api/v1/notifications
 * Get user notifications with pagination and filtering
 */
export declare const getNotifications: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * GET /api/v1/notifications/:notificationId
 * Get a specific notification
 */
export declare const getNotification: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * PATCH /api/v1/notifications/read
 * Mark specific notifications as read
 */
export declare const markAsRead: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * PATCH /api/v1/notifications/read-all
 * Mark all notifications as read
 */
export declare const markAllAsRead: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * DELETE /api/v1/notifications/bulk
 * Delete multiple notifications
 */
export declare const deleteNotifications: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * DELETE /api/v1/notifications/clear-old
 * Clear old read notifications
 */
export declare const clearOldNotifications: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * GET /api/v1/notifications/unread/count
 * Get count of unread notifications
 */
export declare const getUnreadCount: (req: Request, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=notification.controllers.d.ts.map
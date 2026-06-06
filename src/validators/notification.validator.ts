/**
 * Notification Validators
 *
 * Zod schemas for notification operation validation.
 */

import { z } from "zod";

/**
 * List Notifications Query Schema
 */
export const listNotificationsSchema = z
    .object({
        page: z.coerce.number().int().min(1).default(1),
        pageSize: z.coerce.number().int().min(1).max(100).default(20),
        unreadOnly: z.coerce.boolean().default(false),
        type: z
            .enum([
                "MEETING_REMINDER",
                "MEETING_UPDATE",
                "TASK_DUE",
                "TASK_ASSIGNED",
            ])
            .optional(),
    })
    .describe("List notifications query parameters");

export type ListNotificationsQuery = z.infer<typeof listNotificationsSchema>;

/**
 * Mark As Read Schema
 */
export const markAsReadSchema = z
    .object({
        notificationIds: z
            .string()
            .uuid()
            .array()
            .min(1, "At least one notification ID required"),
    })
    .describe("Mark notifications as read request");

export type MarkAsReadInput = z.infer<typeof markAsReadSchema>;

/**
 * Bulk Delete Schema
 */
export const bulkDeleteSchema = z
    .object({
        notificationIds: z
            .string()
            .uuid()
            .array()
            .min(1, "At least one notification ID required"),
    })
    .describe("Delete multiple notifications request");

export type BulkDeleteInput = z.infer<typeof bulkDeleteSchema>;

/**
 * Clear All Read Notifications Schema
 */
export const clearReadSchema = z
    .object({
        olderThanDays: z.coerce.number().int().min(1).max(365).default(30),
    })
    .describe("Clear read notifications older than specified days");

export type ClearReadInput = z.infer<typeof clearReadSchema>;

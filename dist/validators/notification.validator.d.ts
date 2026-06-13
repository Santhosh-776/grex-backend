/**
 * Notification Validators
 *
 * Zod schemas for notification operation validation.
 */
import { z } from "zod";
/**
 * List Notifications Query Schema
 */
export declare const listNotificationsSchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    pageSize: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    unreadOnly: z.ZodDefault<z.ZodCoercedBoolean<unknown>>;
    type: z.ZodOptional<z.ZodEnum<{
        MEETING_REMINDER: "MEETING_REMINDER";
        MEETING_UPDATE: "MEETING_UPDATE";
        TASK_DUE: "TASK_DUE";
        TASK_ASSIGNED: "TASK_ASSIGNED";
    }>>;
}, z.core.$strip>;
export type ListNotificationsQuery = z.infer<typeof listNotificationsSchema>;
/**
 * Mark As Read Schema
 */
export declare const markAsReadSchema: z.ZodObject<{
    notificationIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type MarkAsReadInput = z.infer<typeof markAsReadSchema>;
/**
 * Bulk Delete Schema
 */
export declare const bulkDeleteSchema: z.ZodObject<{
    notificationIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type BulkDeleteInput = z.infer<typeof bulkDeleteSchema>;
/**
 * Clear All Read Notifications Schema
 */
export declare const clearReadSchema: z.ZodObject<{
    olderThanDays: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type ClearReadInput = z.infer<typeof clearReadSchema>;
//# sourceMappingURL=notification.validator.d.ts.map
/**
 * Meeting Validators
 *
 * Zod schemas for meeting operation validation.
 */
import { z } from "zod";
/**
 * Create Meeting Schema
 */
export declare const createMeetingSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    scheduledAt: z.ZodCoercedDate<unknown>;
    teamId: z.ZodString;
}, z.core.$strip>;
export type CreateMeetingInput = z.infer<typeof createMeetingSchema>;
/**
 * Update Meeting Schema
 */
export declare const updateMeetingSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    scheduledAt: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    status: z.ZodOptional<z.ZodEnum<{
        SCHEDULED: "SCHEDULED";
        ONGOING: "ONGOING";
        COMPLETED: "COMPLETED";
    }>>;
}, z.core.$strip>;
export type UpdateMeetingInput = z.infer<typeof updateMeetingSchema>;
/**
 * Get Meetings Query Schema
 */
export declare const getMeetingsQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    pageSize: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    status: z.ZodOptional<z.ZodEnum<{
        SCHEDULED: "SCHEDULED";
        ONGOING: "ONGOING";
        COMPLETED: "COMPLETED";
    }>>;
}, z.core.$strip>;
export type GetMeetingsQuery = z.infer<typeof getMeetingsQuerySchema>;
//# sourceMappingURL=meeting.validator.d.ts.map
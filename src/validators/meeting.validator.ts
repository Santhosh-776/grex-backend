/**
 * Meeting Validators
 *
 * Zod schemas for meeting operation validation.
 */

import { z } from "zod";

/**
 * Create Meeting Schema
 */
export const createMeetingSchema = z
    .object({
        title: z
            .string()
            .min(1, "Title is required")
            .max(255, "Title must be less than 255 characters")
            .trim(),
        description: z
            .string()
            .max(5000, "Description must be less than 5000 characters")
            .optional()
            .nullable(),
        scheduledAt: z.coerce.date().describe("Meeting start time"),
        teamId: z.string().uuid("Invalid team ID"),
    })
    .describe("Create meeting request");

export type CreateMeetingInput = z.infer<typeof createMeetingSchema>;

/**
 * Update Meeting Schema
 */
export const updateMeetingSchema = z
    .object({
        title: z
            .string()
            .min(1, "Title is required")
            .max(255, "Title must be less than 255 characters")
            .trim()
            .optional(),
        description: z
            .string()
            .max(5000, "Description must be less than 5000 characters")
            .optional()
            .nullable(),
        scheduledAt: z.coerce.date().optional().describe("Meeting start time"),
        status: z
            .enum(["SCHEDULED", "ONGOING", "COMPLETED"])
            .optional()
            .describe("Meeting status"),
    })
    .describe("Update meeting request");

export type UpdateMeetingInput = z.infer<typeof updateMeetingSchema>;

/**
 * Get Meetings Query Schema
 */
export const getMeetingsQuerySchema = z
    .object({
        page: z.coerce.number().int().min(1).default(1),
        pageSize: z.coerce.number().int().min(1).max(100).default(10),
        status: z
            .enum(["SCHEDULED", "ONGOING", "COMPLETED"])
            .optional()
            .describe("Filter by meeting status"),
    })
    .describe("Get meetings query parameters");

export type GetMeetingsQuery = z.infer<typeof getMeetingsQuerySchema>;

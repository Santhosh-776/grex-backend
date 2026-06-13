import { z } from "zod";

/**
 * Team Creation Validation
 * - Name: required, 1-100 chars
 * - Description: optional, 0-500 chars
 * - CreatedBy: required UUID (user ID)
 */
export const createTeamSchema = z.object({
    name: z
        .string()
        .min(1, "Team name is required")
        .max(100, "Team name must be 100 characters or less")
        .trim()
        .describe("Name of the team to create"),
    description: z
        .string()
        .max(500, "Description must be 500 characters or less")
        .trim()
        .optional()
        .describe("Optional description of the team"),
});

export type CreateTeamInput = z.infer<typeof createTeamSchema>;

/**
 * Team Update Validation
 * - Name: optional, 1-100 chars
 * - Description: optional, 0-500 chars
 */
export const updateTeamSchema = z.object({
    name: z
        .string()
        .min(1, "Team name is required if provided")
        .max(100, "Team name must be 100 characters or less")
        .trim()
        .optional(),
    description: z
        .string()
        .max(500, "Description must be 500 characters or less")
        .trim()
        .optional(),
});

export type UpdateTeamInput = z.infer<typeof updateTeamSchema>;

/**
 * Member Role Update Validation
 * - Role: must be one of the valid team roles
 */
export const updateRoleSchema = z.object({
    role: z
        .enum(["OWNER", "ADMIN", "MEMBER", "VIEWER"] as const)
        .describe("New role for the team member"),
});

export type UpdateRoleInput = z.infer<typeof updateRoleSchema>;

/**
 * Invite Link Acceptance Validation
 * - Token: required, non-empty string
 */
export const acceptInviteSchema = z.object({
    token: z
        .string()
        .min(1, "Invite token is required")
        .describe("The invite token from the invite link"),
});

export type AcceptInviteInput = z.infer<typeof acceptInviteSchema>;

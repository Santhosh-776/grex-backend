import { z } from "zod";
/**
 * Team Creation Validation
 * - Name: required, 1-100 chars
 * - Description: optional, 0-500 chars
 * - CreatedBy: required UUID (user ID)
 */
export declare const createTeamSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type CreateTeamInput = z.infer<typeof createTeamSchema>;
/**
 * Team Update Validation
 * - Name: optional, 1-100 chars
 * - Description: optional, 0-500 chars
 */
export declare const updateTeamSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type UpdateTeamInput = z.infer<typeof updateTeamSchema>;
/**
 * Member Role Update Validation
 * - Role: must be one of the valid team roles
 */
export declare const updateRoleSchema: z.ZodObject<{
    role: z.ZodEnum<{
        OWNER: "OWNER";
        ADMIN: "ADMIN";
        MEMBER: "MEMBER";
        VIEWER: "VIEWER";
    }>;
}, z.core.$strip>;
export type UpdateRoleInput = z.infer<typeof updateRoleSchema>;
/**
 * Invite Link Acceptance Validation
 * - Token: required, non-empty string
 */
export declare const acceptInviteSchema: z.ZodObject<{
    token: z.ZodString;
}, z.core.$strip>;
export type AcceptInviteInput = z.infer<typeof acceptInviteSchema>;
//# sourceMappingURL=team.validator.d.ts.map
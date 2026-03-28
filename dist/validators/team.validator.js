import { z } from "zod";
export const createTeamSchema = z.object({
    name: z.string().min(1, "Team name is required").max(100),
    description: z.string().max(500).optional(),
    createdBy: z.string().uuid("Invalid user ID"),
});
export const updateRoleSchema = z.object({
    role: z.enum(["OWNER", "ADMIN", "MEMBER", "VIEWER"], {
        message: "Role must be OWNER, ADMIN, MEMBER, or VIEWER",
    }),
});
export const acceptInviteSchema = z.object({
    token: z.string().min(1, "Token is required"),
});
//# sourceMappingURL=team.validator.js.map
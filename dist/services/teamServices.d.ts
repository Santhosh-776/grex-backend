export interface Team {
    name: string;
    description?: string;
    createdBy: string;
}
/**
 * Create a new team
 * Creator is automatically added as ADMIN member
 */
export declare const createTeamService: (teamData: Team) => Promise<{
    createdBy: {
        name: string;
        id: string;
        email: string;
        profileImage: string | null;
    };
    members: ({
        user: {
            name: string;
            id: string;
            email: string;
            profileImage: string | null;
        };
    } & {
        id: string;
        userId: string;
        teamId: string;
        role: import("../generated/prisma/enums.js").Role;
        joinedAt: Date;
    })[];
} & {
    name: string;
    id: string;
    createdAt: Date;
    userId: string;
    description: string | null;
}>;
/**
 * Get all teams for a user
 */
export declare const getAllTeamsService: (userId: string) => Promise<({
    members: ({
        user: {
            name: string;
            id: string;
            email: string;
            profileImage: string | null;
        };
    } & {
        id: string;
        userId: string;
        teamId: string;
        role: import("../generated/prisma/enums.js").Role;
        joinedAt: Date;
    })[];
} & {
    name: string;
    id: string;
    createdAt: Date;
    userId: string;
    description: string | null;
})[]>;
/**
 * Get details for a specific team
 */
export declare const getTeamDetailsService: (teamId: string, userId: string) => Promise<{
    createdBy: {
        name: string;
        id: string;
        email: string;
        profileImage: string | null;
    };
    members: ({
        user: {
            name: string;
            id: string;
            email: string;
            profileImage: string | null;
        };
    } & {
        id: string;
        userId: string;
        teamId: string;
        role: import("../generated/prisma/enums.js").Role;
        joinedAt: Date;
    })[];
} & {
    name: string;
    id: string;
    createdAt: Date;
    userId: string;
    description: string | null;
}>;
/**
 * Update a team's details
 * Only ADMIN or OWNER can update
 */
export declare const updateTeamService: (teamId: string, updateData: {
    name?: string;
    description?: string;
}, requestingUserId: string) => Promise<{
    name: string;
    id: string;
    createdAt: Date;
    userId: string;
    description: string | null;
}>;
/**
 * Delete a team
 * Only ADMIN or OWNER can delete
 * Cannot delete if it's the last team with only one admin
 */
export declare const deleteTeamService: (teamId: string, requestingUserId: string) => Promise<{
    message: string;
}>;
/**
 * Generate an invite link for a team
 * Only ADMIN or OWNER can generate invites
 * Prevents duplicate active invites for same team
 */
export declare const generateInviteLinkService: (teamId: string, requestingUserId: string) => Promise<{
    inviteToken: string;
    inviteUrl: string;
    expiresAt: Date;
}>;
/**
 * Get details of an invite link
 */
export declare const getInviteDetailsService: (token: string) => Promise<{
    team: {
        name: string;
        id: string;
        description: string | null;
    };
} & {
    id: string;
    createdAt: Date;
    token: string;
    expiresAt: Date;
    teamId: string;
    used: boolean;
}>;
/**
 * Accept an invite link and join a team
 * Validates token exists, not expired, and not already used
 */
export declare const acceptInviteLinkService: (token: string, userId: string) => Promise<{
    teamId: string;
    userId: string;
    role: import("../generated/prisma/enums.js").Role;
    teamName: string;
}>;
/**
 * Remove a member from a team
 * Only ADMIN or OWNER can remove members
 * Cannot remove self
 * Cannot remove if they're the last owner
 */
export declare const removeMemberService: (teamId: string, memberId: string, requestingUserId: string) => Promise<{
    message: string;
}>;
/**
 * Update a member's role
 * Only ADMIN or OWNER can update roles
 * Validates role is valid
 */
export declare const updateMemberRoleService: (teamId: string, memberId: string, role: string, requestingUserId: string) => Promise<{
    user: {
        name: string;
        id: string;
        email: string;
        profileImage: string | null;
    };
} & {
    id: string;
    userId: string;
    teamId: string;
    role: import("../generated/prisma/enums.js").Role;
    joinedAt: Date;
}>;
//# sourceMappingURL=teamServices.d.ts.map
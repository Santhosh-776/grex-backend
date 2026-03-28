export interface Team {
    name: string;
    description?: string;
    createdBy: string;
}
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
    description: string | null;
    userId: string;
}>;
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
    description: string | null;
    userId: string;
})[]>;
export declare const deleteTeamService: (teamId: string, requestingUserId: string) => Promise<{
    message: string;
}>;
export declare const generateInviteLinkService: (teamId: string, requestingUserId: string) => Promise<string>;
export declare const acceptInviteLinkService: (token: string, userId: string) => Promise<{
    message: string;
}>;
export declare const removeMemberService: (teamId: string, memberId: string, requestingUserId: string) => Promise<{
    message: string;
}>;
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
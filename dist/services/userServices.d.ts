export declare function findUserByEmail(email: string): Promise<{
    name: string;
    id: string;
    email: string;
    profileImage: string | null;
    createdAt: Date;
    updatedAt: Date;
    hashedPassword: string | null;
} | null>;
export declare function findUserById(userId: string): Promise<{
    name: string;
    id: string;
    email: string;
    profileImage: string | null;
    createdAt: Date;
    updatedAt: Date;
} | null>;
export declare function getUserRoles(userId: string): Promise<{
    memberships: ({
        team: {
            name: string;
            id: string;
        };
    } & {
        id: string;
        userId: string;
        teamId: string;
        role: import("../generated/prisma/enums.js").Role;
        joinedAt: Date;
    })[];
    ownedTeams: {
        name: string;
        id: string;
        createdAt: Date;
    }[];
}>;
export declare const getUserProfile: (userId: string) => Promise<{
    name: string;
    id: string;
    email: string;
    profileImage: string | null;
    createdAt: Date;
    updatedAt: Date;
} | null>;
//# sourceMappingURL=userServices.d.ts.map
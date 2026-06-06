import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { AppError } from "../../utils/AppError.js";
import {
    createTeamService,
    getAllTeamsService,
    deleteTeamService,
    generateInviteLinkService,
    acceptInviteLinkService,
    removeMemberService,
    updateMemberRoleService,
} from "../../services/teamServices.js";
import { prisma } from "../../utils/prisma.js";

// Mock Prisma
vi.mock("../../utils/prisma", () => ({
    prisma: {
        team: {
            create: vi.fn(),
            findMany: vi.fn(),
            delete: vi.fn(),
        },
        teamMember: {
            findUnique: vi.fn(),
            findMany: vi.fn(),
            count: vi.fn(),
            create: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
        },
        user: {
            findUnique: vi.fn(),
        },
        invite: {
            create: vi.fn(),
            findUnique: vi.fn(),
            findFirst: vi.fn(),
            update: vi.fn(),
        },
    },
}));

// Mock logger
vi.mock("../../utils/logger", () => ({
    default: {
        info: vi.fn(),
        error: vi.fn(),
        warn: vi.fn(),
        debug: vi.fn(),
    },
}));

// Mock userServices
vi.mock("../../services/userServices", () => ({
    findUserById: vi.fn(),
}));

import { findUserById } from "../../services/userServices.js";

describe("Team Services", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    // ========================================================================
    // CREATE TEAM TESTS
    // ========================================================================
    describe("createTeamService", () => {
        it("should create a team successfully", async () => {
            const userId = "user-123";
            const teamData = {
                name: "My Team",
                description: "Team description",
                createdBy: userId,
            };

            vi.mocked(findUserById).mockResolvedValue({
                id: userId,
                email: "user@example.com",
                name: "User",
                profileImage: null,
                createdAt: new Date(),
                updatedAt: new Date(),
            });

            vi.mocked(prisma.team.create).mockResolvedValue({
                id: "team-123",
                name: "My Team",
                description: "Team description",
                createdBy: userId,
                createdAt: new Date(),
                updatedAt: new Date(),
                CreatedByUser: {
                    id: userId,
                    name: "User",
                    email: "user@example.com",
                    profileImage: null,
                },
                members: [
                    {
                        id: "member-123",
                        userId,
                        teamId: "team-123",
                        role: "ADMIN" as const,
                    joinedAt: new Date(),
                        user: {
                            id: userId,
                            name: "User",
                            email: "user@example.com",
                            profileImage: null,
                        },
                    },
                ],
            } as any);

            const result = await createTeamService(teamData);

            expect(result).toBeDefined();
            expect(result.id).toBe("team-123");
            expect(result.name).toBe("My Team");
            expect(prisma.team.create).toHaveBeenCalled();
        });

        it("should throw error if user does not exist", async () => {
            const userId = "invalid-user";
            const teamData = {
                name: "My Team",
                description: "Team description",
                createdBy: userId,
            };

            vi.mocked(findUserById).mockResolvedValue(null);

            await expect(createTeamService(teamData)).rejects.toThrow(AppError);
        });

        it("should throw error if team name is empty", async () => {
            const userId = "user-123";
            const teamData = {
                name: "",
                description: "Team description",
                createdBy: userId,
            };

            vi.mocked(findUserById).mockResolvedValue({
                id: userId,
                email: "user@example.com",
                name: "User",
                profileImage: null,
                createdAt: new Date(),
                updatedAt: new Date(),
            });

            await expect(createTeamService(teamData)).rejects.toThrow();
        });
    });

    // ========================================================================
    // GET ALL TEAMS TESTS
    // ========================================================================
    describe("getAllTeamsService", () => {
        it("should return all teams for a user", async () => {
            const userId = "user-123";
            const teams = [
                {
                    id: "team-1",
                    name: "Team 1",
                    description: "Description 1",
                    createdBy: userId,
                    createdAt: new Date(),
                updatedAt: new Date(),
                    members: [],
                },
                {
                    id: "team-2",
                    name: "Team 2",
                    description: "Description 2",
                    createdBy: userId,
                    createdAt: new Date(),
                updatedAt: new Date(),
                    members: [],
                },
            ];

            vi.mocked(prisma.team.findMany).mockResolvedValue(teams as any);

            const result = await getAllTeamsService(userId);

            expect(result).toHaveLength(2);
            expect(result[0].name).toBe("Team 1");
            expect(prisma.team.findMany).toHaveBeenCalledWith(
                expect.any(Object),
            );
        });

        it("should throw error if userId is missing", async () => {
            await expect(getAllTeamsService("")).rejects.toThrow();
        });
    });

    // ========================================================================
    // DELETE TEAM TESTS
    // ========================================================================
    describe("deleteTeamService", () => {
        it("should delete a team successfully", async () => {
            const teamId = "team-123";
            const userId = "user-123";

            vi.mocked(prisma.teamMember.findUnique).mockResolvedValue({
                id: "member-123",
                userId,
                teamId,
                role: "ADMIN" as const,
                    joinedAt: new Date(),
            });

            vi.mocked(prisma.teamMember.count).mockResolvedValue(2); // At least 2 admins

            vi.mocked(prisma.team.delete).mockResolvedValue({
                id: teamId,
                name: "Team",
                description: null,
                createdBy: userId,
                createdAt: new Date(),
                updatedAt: new Date(),
                updatedAt: new Date(),
            } as any);

            const result = await deleteTeamService(teamId, userId);

            expect(result.message).toBe("Team deleted successfully");
            expect(prisma.team.delete).toHaveBeenCalledWith({
                where: { id: teamId },
            });
        });

        it("should throw error if user is not ADMIN or OWNER", async () => {
            const teamId = "team-123";
            const userId = "user-123";

            vi.mocked(prisma.teamMember.findUnique).mockResolvedValue({
                id: "member-123",
                userId,
                teamId,
                role: "MEMBER" as const,
                    joinedAt: new Date(),
            });

            await expect(deleteTeamService(teamId, userId)).rejects.toThrow();
        });

        it("should throw error if user is the only admin", async () => {
            const teamId = "team-123";
            const userId = "user-123";

            vi.mocked(prisma.teamMember.findUnique).mockResolvedValue({
                id: "member-123",
                userId,
                teamId,
                role: "ADMIN" as const,
                    joinedAt: new Date(),
            });

            vi.mocked(prisma.teamMember.count).mockResolvedValue(1); // Only 1 admin

            await expect(deleteTeamService(teamId, userId)).rejects.toThrow(
                "Cannot delete team: Must have at least one administrator",
            );
        });
    });

    // ========================================================================
    // GENERATE INVITE LINK TESTS
    // ========================================================================
    describe("generateInviteLinkService", () => {
        it("should generate an invite link successfully", async () => {
            const teamId = "team-123";
            const userId = "user-123";

            vi.mocked(prisma.teamMember.findUnique).mockResolvedValue({
                id: "member-123",
                userId,
                teamId,
                role: "ADMIN" as const,
                    joinedAt: new Date(),
            });

            vi.mocked(prisma.invite.findFirst).mockResolvedValue(null); // No active invites

            vi.mocked(prisma.invite.create).mockResolvedValue({
                id: "invite-123",
                token: "abc123",
                teamId,
                used: false,
                createdAt: new Date(),
                updatedAt: new Date(),
                expiresAt: new Date(Date.now() + 86400000),
            } as any);

            const result = await generateInviteLinkService(teamId, userId);

            expect(result.inviteToken).toBeDefined();
            expect(result.inviteUrl).toContain("invite");
            expect(prisma.invite.create).toHaveBeenCalled();
        });

        it("should throw error if active invite already exists", async () => {
            const teamId = "team-123";
            const userId = "user-123";

            vi.mocked(prisma.teamMember.findUnique).mockResolvedValue({
                id: "member-123",
                userId,
                teamId,
                role: "ADMIN" as const,
                    joinedAt: new Date(),
            });

            vi.mocked(prisma.invite.findFirst).mockResolvedValue({
                id: "invite-123",
                token: "abc123",
                teamId,
                used: false,
                createdAt: new Date(),
                updatedAt: new Date(),
                expiresAt: new Date(Date.now() + 86400000),
            } as any);

            await expect(
                generateInviteLinkService(teamId, userId),
            ).rejects.toThrow("An active invite link already exists");
        });
    });

    // ========================================================================
    // ACCEPT INVITE TESTS
    // ========================================================================
    describe("acceptInviteLinkService", () => {
        it("should accept an invite successfully", async () => {
            const token = "valid-token";
            const userId = "user-123";
            const teamId = "team-123";

            vi.mocked(prisma.invite.findUnique).mockResolvedValue({
                id: "invite-123",
                token,
                teamId,
                used: false,
                createdAt: new Date(),
                updatedAt: new Date(),
                expiresAt: new Date(Date.now() + 86400000),
            } as any);

            vi.mocked(prisma.teamMember.findUnique).mockResolvedValue(null); // User not already a member

            vi.mocked(prisma.teamMember.create).mockResolvedValue({
                id: "member-123",
                userId,
                teamId,
                role: "MEMBER" as const,
                    joinedAt: new Date(),
                user: {
                    id: userId,
                    name: "User",
                    email: "user@example.com",
                    profileImage: null,
                },
                team: {
                    id: teamId,
                    name: "Team",
                },
            } as any);

            vi.mocked(prisma.invite.update).mockResolvedValue({
                id: "invite-123",
                token,
                teamId,
                used: true,
                createdAt: new Date(),
                updatedAt: new Date(),
                expiresAt: new Date(),
            } as any);

            const result = await acceptInviteLinkService(token, userId);

            expect(result.teamId).toBe(teamId);
            expect(result.userId).toBe(userId);
            expect(result.role).toBe("MEMBER");
        });

        it("should throw error if invite is expired", async () => {
            const token = "expired-token";
            const userId = "user-123";

            vi.mocked(prisma.invite.findUnique).mockResolvedValue({
                id: "invite-123",
                token,
                teamId: "team-123",
                used: false,
                createdAt: new Date(),
                updatedAt: new Date(),
                expiresAt: new Date(Date.now() - 1000), // Expired
            } as any);

            await expect(
                acceptInviteLinkService(token, userId),
            ).rejects.toThrow("Invite link has expired");
        });

        it("should throw error if invite is already used", async () => {
            const token = "used-token";
            const userId = "user-123";

            vi.mocked(prisma.invite.findUnique).mockResolvedValue({
                id: "invite-123",
                token,
                teamId: "team-123",
                used: true,
                createdAt: new Date(),
                updatedAt: new Date(),
                expiresAt: new Date(Date.now() + 86400000),
            } as any);

            await expect(
                acceptInviteLinkService(token, userId),
            ).rejects.toThrow("Invite link has already been used");
        });
    });

    // ========================================================================
    // REMOVE MEMBER TESTS
    // ========================================================================
    describe("removeMemberService", () => {
        it("should remove a member successfully", async () => {
            const teamId = "team-123";
            const memberId = "member-456";
            const requestingUserId = "user-123";

            vi.mocked(prisma.teamMember.findUnique)
                .mockResolvedValueOnce({
                    id: "member-123",
                    userId: requestingUserId,
                    teamId,
                    role: "ADMIN" as const,
                    joinedAt: new Date(),
                })
                .mockResolvedValueOnce({
                    id: memberId,
                    userId: "other-user",
                    teamId,
                    role: "MEMBER" as const,
                    joinedAt: new Date(),
                });

            vi.mocked(prisma.teamMember.count).mockResolvedValue(2); // At least 2 admins remaining

            vi.mocked(prisma.teamMember.delete).mockResolvedValue({
                id: memberId,
                userId: "other-user",
                teamId,
                role: "MEMBER" as const,
                    joinedAt: new Date(),
            } as any);

            const result = await removeMemberService(
                teamId,
                memberId,
                requestingUserId,
            );

            expect(result.message).toBe("Member removed successfully");
        });

        it("should throw error if user tries to remove self", async () => {
            const teamId = "team-123";
            const memberId = "member-123";
            const userId = "user-123";

            vi.mocked(prisma.teamMember.findUnique)
                .mockResolvedValueOnce({
                    id: "member-123",
                    userId,
                    teamId,
                    role: "ADMIN" as const,
                    joinedAt: new Date(),
                })
                .mockResolvedValueOnce({
                    id: memberId,
                    userId: userId, // Same user
                    teamId,
                    role: "ADMIN" as const,
                    joinedAt: new Date(),
                });

            await expect(
                removeMemberService(teamId, memberId, userId),
            ).rejects.toThrow("cannot remove yourself");
        });

        it("should throw error if removing last admin", async () => {
            const teamId = "team-123";
            const memberId = "member-456";
            const requestingUserId = "user-123";

            vi.mocked(prisma.teamMember.findUnique)
                .mockResolvedValueOnce({
                    id: "member-123",
                    userId: requestingUserId,
                    teamId,
                    role: "ADMIN" as const,
                    joinedAt: new Date(),
                })
                .mockResolvedValueOnce({
                    id: memberId,
                    userId: "other-user",
                    teamId,
                    role: "ADMIN" as const,
                    joinedAt: new Date(),
                });

            vi.mocked(prisma.teamMember.count).mockResolvedValue(0); // No other admins

            await expect(
                removeMemberService(teamId, memberId, requestingUserId),
            ).rejects.toThrow(
                "Cannot remove: Team must have at least one administrator",
            );
        });
    });

    // ========================================================================
    // UPDATE MEMBER ROLE TESTS
    // ========================================================================
    describe("updateMemberRoleService", () => {
        it("should update member role successfully", async () => {
            const teamId = "team-123";
            const memberId = "member-456";
            const requestingUserId = "user-123";

            vi.mocked(prisma.teamMember.findUnique)
                .mockResolvedValueOnce({
                    id: "member-123",
                    userId: requestingUserId,
                    teamId,
                    role: "ADMIN" as const,
                    joinedAt: new Date(),
                })
                .mockResolvedValueOnce({
                    id: memberId,
                    userId: "other-user",
                    teamId,
                    role: "MEMBER" as const,
                    joinedAt: new Date(),
                });

            vi.mocked(prisma.teamMember.update).mockResolvedValue({
                id: memberId,
                userId: "other-user",
                teamId,
                role: "ADMIN" as const,
                    joinedAt: new Date(),
                user: {
                    id: "other-user",
                    name: "Other User",
                    email: "other@example.com",
                    profileImage: null,
                },
            } as any);

            const result = await updateMemberRoleService(
                teamId,
                memberId,
                "ADMIN",
                requestingUserId,
            );

            expect(result.role).toBe("ADMIN");
        });

        it("should throw error if role is invalid", async () => {
            const teamId = "team-123";
            const memberId = "member-456";
            const requestingUserId = "user-123";

            vi.mocked(prisma.teamMember.findUnique).mockResolvedValueOnce({
                id: "member-123",
                userId: requestingUserId,
                teamId,
                role: "ADMIN" as const,
                    joinedAt: new Date(),
            });

            await expect(
                updateMemberRoleService(
                    teamId,
                    memberId,
                    "INVALID",
                    requestingUserId,
                ),
            ).rejects.toThrow();
        });

        it("should throw error if trying to downgrade last owner", async () => {
            const teamId = "team-123";
            const memberId = "member-456";
            const requestingUserId = "user-123";

            vi.mocked(prisma.teamMember.findUnique)
                .mockResolvedValueOnce({
                    id: "member-123",
                    userId: requestingUserId,
                    teamId,
                    role: "ADMIN" as const,
                    joinedAt: new Date(),
                })
                .mockResolvedValueOnce({
                    id: memberId,
                    userId: "other-user",
                    teamId,
                    role: "OWNER" as const,
                    joinedAt: new Date(),
                });

            vi.mocked(prisma.teamMember.count).mockResolvedValue(0); // No other owners

            await expect(
                updateMemberRoleService(
                    teamId,
                    memberId,
                    "ADMIN",
                    requestingUserId,
                ),
            ).rejects.toThrow(
                "Cannot change role: Team must have at least one owner",
            );
        });
    });
});

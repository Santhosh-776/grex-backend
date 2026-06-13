import { prisma } from "../utils/prisma.js";
import { findUserById } from "./userServices.js";
import { nanoid } from "nanoid";
import { AppError } from "../utils/AppError.js";
import logger from "../utils/logger.js";
import {
    permissionErrors,
    resourceErrors,
    validationErrors,
} from "../utils/ERROR_HANDLING_GUIDE.js";

export interface Team {
    name: string;
    description?: string;
    createdBy: string;
}

/**
 * Create a new team
 * Creator is automatically added as ADMIN member
 */
export const createTeamService = async (teamData: Team) => {
    // Validate user exists
    const user = await findUserById(teamData.createdBy);
    if (!user) {
        throw resourceErrors.not_found("User", teamData.createdBy);
    }

    // Validate team name is provided
    if (!teamData.name || teamData.name.trim().length === 0) {
        throw validationErrors.missing_field("name");
    }

    // Check for duplicate team names for the same user (optional business rule)
    // Uncomment to enforce unique team names per user
    // const existingTeam = await prisma.team.findFirst({
    //   where: { name: teamData.name, createdById: teamData.createdBy },
    // });
    // if (existingTeam) {
    //   throw resourceErrors.duplicate("Team name", teamData.name);
    // }

    logger.info(
        { userId: teamData.createdBy, teamName: teamData.name },
        "Creating team",
    );

    const newTeam = await prisma.team.create({
        data: {
            name: teamData.name,
            description: teamData.description || null,
            createdBy: {
                connect: { id: teamData.createdBy },
            },
            members: {
                create: {
                    user: { connect: { id: teamData.createdBy } },
                    role: "ADMIN",
                },
            },
        },
        include: {
            createdBy: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    profileImage: true,
                },
            },
            members: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            profileImage: true,
                        },
                    },
                },
            },
        },
    });

    logger.info({ teamId: newTeam.id }, "Team created successfully");
    return newTeam;
};

/**
 * Get all teams for a user
 */
export const getAllTeamsService = async (userId: string) => {
    if (!userId) {
        throw validationErrors.missing_field("userId");
    }

    logger.info({ userId }, "Fetching teams");

    return prisma.team.findMany({
        where: {
            members: {
                some: { userId },
            },
        },
        include: {
            members: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            profileImage: true,
                        },
                    },
                },
            },
        },
    });
};

/**
 * Get details for a specific team
 */
export const getTeamDetailsService = async (teamId: string, userId: string) => {
    if (!teamId || !userId) {
        throw validationErrors.missing_field("teamId or userId");
    }

    logger.info({ teamId, userId }, "Fetching team details");

    const team = await prisma.team.findFirst({
        where: {
            id: teamId,
            members: {
                some: { userId },
            },
        },
        include: {
            members: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            profileImage: true,
                        },
                    },
                },
            },
            createdBy: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    profileImage: true,
                },
            },
        },
    });

    if (!team) {
        throw resourceErrors.not_found("Team", teamId);
    }

    return team;
};

/**
 * Update a team's details
 * Only ADMIN or OWNER can update
 */
export const updateTeamService = async (
    teamId: string,
    updateData: { name?: string; description?: string },
    requestingUserId: string,
) => {
    if (!teamId || !requestingUserId) {
        throw validationErrors.missing_field("teamId or requestingUserId");
    }

    // Validate requester has permission
    const membership = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId: requestingUserId, teamId } },
    });

    if (!membership) {
        throw resourceErrors.not_found("Team", teamId);
    }

    if (membership.role !== "ADMIN" && membership.role !== "OWNER") {
        throw permissionErrors.insufficient_permissions("update this team");
    }

    logger.info({ teamId, userId: requestingUserId }, "Updating team");

    const updatedTeam = await prisma.team.update({
        where: { id: teamId },
        data: {
            ...(updateData.name && { name: updateData.name }),
            ...(updateData.description !== undefined && { description: updateData.description }),
        },
    });

    logger.info({ teamId }, "Team updated successfully");
    return updatedTeam;
};
/**
 * Delete a team
 * Only ADMIN or OWNER can delete
 * Cannot delete if it's the last team with only one admin
 */
export const deleteTeamService = async (
    teamId: string,
    requestingUserId: string,
) => {
    if (!teamId || !requestingUserId) {
        throw validationErrors.missing_field("teamId or requestingUserId");
    }

    // Validate requester has permission
    const membership = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId: requestingUserId, teamId } },
    });

    if (!membership) {
        throw resourceErrors.not_found("Team", teamId);
    }

    if (membership.role !== "ADMIN" && membership.role !== "OWNER") {
        throw permissionErrors.insufficient_permissions("delete this team");
    }

    // Count owners and admins in team
    const adminCount = await prisma.teamMember.count({
        where: {
            teamId,
            role: { in: ["OWNER", "ADMIN"] },
        },
    });

    // Business rule: Prevent deleting if user is the last owner/admin
    if (adminCount === 1) {
        throw new AppError(
            "Cannot delete team: Must have at least one administrator",
            400,
        );
    }

    logger.info({ teamId, userId: requestingUserId }, "Deleting team");

    await prisma.team.delete({ where: { id: teamId } });

    logger.info({ teamId }, "Team deleted successfully");
    return { message: "Team deleted successfully" };
};

/**
 * Generate an invite link for a team
 * Only ADMIN or OWNER can generate invites
 * Prevents duplicate active invites for same team
 */
export const generateInviteLinkService = async (
    teamId: string,
    requestingUserId: string,
) => {
    if (!teamId || !requestingUserId) {
        throw validationErrors.missing_field("teamId or requestingUserId");
    }

    // Validate requester has permission
    const membership = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId: requestingUserId, teamId } },
    });

    if (!membership) {
        throw resourceErrors.not_found("Team", teamId);
    }

    if (membership.role !== "ADMIN" && membership.role !== "OWNER") {
        throw permissionErrors.insufficient_permissions(
            "generate invite links",
        );
    }

    // Check for existing active invites (not used, not expired)
    const activeInvite = await prisma.invite.findFirst({
        where: {
            teamId,
            used: false,
            expiresAt: { gt: new Date() },
        },
    });

    // If an active invite already exists, return it instead of creating a duplicate
    if (activeInvite) {
        const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
        const inviteUrl = `${frontendUrl}/teams/invite/${activeInvite.token}`;
        logger.info({ teamId, token: activeInvite.token }, "Returning existing active invite");
        return {
            inviteToken: activeInvite.token,
            inviteUrl,
            expiresAt: activeInvite.expiresAt,
        };
    }

    logger.info({ teamId, userId: requestingUserId }, "Generating invite link");

    const token = nanoid(24);
    const expiresAt = new Date(Date.now() + 86400000); // 24 hours

    await prisma.invite.create({
        data: {
            token,
            teamId,
            expiresAt,
        },
    });

    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
    const inviteUrl = `${frontendUrl}/teams/invite/${token}`;

    logger.info({ teamId, token }, "Invite link generated");

    return {
        inviteToken: token,
        inviteUrl,
        expiresAt,
    };
};

/**
 * Get details of an invite link
 */
export const getInviteDetailsService = async (token: string) => {
    if (!token) {
        throw validationErrors.missing_field("token");
    }

    const invite = await prisma.invite.findUnique({
        where: { token },
        include: {
            team: {
                select: {
                    id: true,
                    name: true,
                    description: true,
                }
            }
        }
    });

    if (!invite) {
        throw new AppError("Invalid or expired invite link", 404);
    }

    if (invite.used) {
        throw new AppError("This invite link has already been used", 400);
    }

    if (invite.expiresAt < new Date()) {
        throw new AppError("This invite link has expired", 400);
    }

    return invite;
};

/**
 * Accept an invite link and join a team
 * Validates token exists, not expired, and not already used
 */
export const acceptInviteLinkService = async (
    token: string,
    userId: string,
) => {
    if (!token || !userId) {
        throw validationErrors.missing_field("token or userId");
    }

    logger.info({ userId }, "Accepting invite");

    // Find and validate invite
    const invite = await prisma.invite.findUnique({ where: { token } });

    if (!invite) {
        throw resourceErrors.not_found("Invite");
    }

    if (invite.used) {
        throw new AppError("Invite link has already been used", 400);
    }

    if (!invite.expiresAt || invite.expiresAt < new Date()) {
        throw new AppError("Invite link has expired", 400);
    }

    // Check if user is already member
    const exists = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId, teamId: invite.teamId } },
    });

    if (exists) {
        throw resourceErrors.already_exists("Your membership in this team");
    }

    // Add user to team
    const newMembership = await prisma.teamMember.create({
        data: {
            userId,
            teamId: invite.teamId,
            role: "MEMBER",
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
            team: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
    });

    // Mark invite as used
    await prisma.invite.update({
        where: { token },
        data: { used: true },
    });

    logger.info(
        { userId, teamId: invite.teamId },
        "User joined team via invite",
    );

    return {
        teamId: newMembership.teamId,
        userId: newMembership.userId,
        role: newMembership.role,
        teamName: newMembership.team.name,
    };
};

/**
 * Remove a member from a team
 * Only ADMIN or OWNER can remove members
 * Cannot remove self
 * Cannot remove if they're the last owner
 */
export const removeMemberService = async (
    teamId: string,
    memberId: string,
    requestingUserId: string,
) => {
    if (!teamId || !memberId || !requestingUserId) {
        throw validationErrors.missing_field(
            "teamId, memberId, or requestingUserId",
        );
    }

    logger.info(
        { teamId, memberId, userId: requestingUserId },
        "Removing member",
    );

    // Validate requester has permission
    const requester = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId: requestingUserId, teamId } },
    });

    if (!requester) {
        throw resourceErrors.not_found("Team", teamId);
    }

    if (requester.role !== "ADMIN" && requester.role !== "OWNER") {
        throw permissionErrors.insufficient_permissions("remove members");
    }

    // Find target member
    const target = await prisma.teamMember.findUnique({
        where: { id: memberId },
    });

    if (!target) {
        throw resourceErrors.not_found("Team member", memberId);
    }

    if (target.teamId !== teamId) {
        throw new AppError("Member does not belong to this team", 400);
    }

    // Business rule: Cannot remove self
    if (target.userId === requestingUserId) {
        throw permissionErrors.cannot_modify_self("remove");
    }

    // Business rule: Prevent removing last owner
    if (target.role === "OWNER" || target.role === "ADMIN") {
        const remainingAdmins = await prisma.teamMember.count({
            where: {
                teamId,
                role: { in: ["OWNER", "ADMIN"] },
                id: { not: memberId },
            },
        });

        if (remainingAdmins === 0) {
            throw new AppError(
                "Cannot remove: Team must have at least one administrator",
                400,
            );
        }
    }

    await prisma.teamMember.delete({ where: { id: memberId } });

    logger.info({ teamId, memberId }, "Member removed successfully");
    return { message: "Member removed successfully" };
};

/**
 * Update a member's role
 * Only ADMIN or OWNER can update roles
 * Validates role is valid
 */
export const updateMemberRoleService = async (
    teamId: string,
    memberId: string,
    role: string,
    requestingUserId: string,
) => {
    if (!teamId || !memberId || !role || !requestingUserId) {
        throw validationErrors.missing_field(
            "teamId, memberId, role, or requestingUserId",
        );
    }

    // Validate role
    const validRoles = ["OWNER", "ADMIN", "MEMBER", "VIEWER"];
    if (!validRoles.includes(role)) {
        throw validationErrors.invalid_input(
            "role",
            `Must be one of: ${validRoles.join(", ")}`,
        );
    }

    logger.info(
        { teamId, memberId, newRole: role, userId: requestingUserId },
        "Updating member role",
    );

    // Validate requester has permission
    const requester = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId: requestingUserId, teamId } },
    });

    if (!requester) {
        throw resourceErrors.not_found("Team", teamId);
    }

    if (requester.role !== "ADMIN" && requester.role !== "OWNER") {
        throw permissionErrors.insufficient_permissions("update member roles");
    }

    // Find target member
    const target = await prisma.teamMember.findUnique({
        where: { id: memberId },
    });

    if (!target) {
        throw resourceErrors.not_found("Team member", memberId);
    }

    if (target.teamId !== teamId) {
        throw new AppError("Member does not belong to this team", 400);
    }

    // Business rule: Cannot downgrade last owner
    if (target.role === "OWNER" && role !== "OWNER") {
        const otherOwners = await prisma.teamMember.count({
            where: {
                teamId,
                role: "OWNER",
                id: { not: memberId },
            },
        });

        if (otherOwners === 0) {
            throw new AppError(
                "Cannot change role: Team must have at least one owner",
                400,
            );
        }
    }

    const updated = await prisma.teamMember.update({
        where: { id: memberId },
        data: { role: role as "OWNER" | "ADMIN" | "MEMBER" | "VIEWER" },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    profileImage: true,
                },
            },
        },
    });

    logger.info({ teamId, memberId }, "Member role updated");
    return updated;
};

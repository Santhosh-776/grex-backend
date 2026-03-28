import { prisma } from "../utils/prisma.js";
import { findUserById } from "./userServices.js";
import { nanoid } from "nanoid";
import { AppError } from "../utils/AppError.js";

export interface Team {
    name: string;
    description?: string;
    createdBy: string;
}

export const createTeamService = async (teamData: Team) => {
    const user = await findUserById(teamData.createdBy);

    if (!user) {
        throw new AppError(`User not found`, 404);
    }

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
                select: { id: true, name: true, email: true, profileImage: true },
            },
            members: {
                include: {
                    user: {
                        select: { id: true, name: true, email: true, profileImage: true },
                    },
                },
            },
        },
    });

    return newTeam;
};

export const getAllTeamsService = async (userId: string) => {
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
                        select: { id: true, name: true, email: true, profileImage: true },
                    },
                },
            },
        },
    });
};

export const deleteTeamService = async (teamId: string, requestingUserId: string) => {
    const membership = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId: requestingUserId, teamId } },
    });

    if (!membership || (membership.role !== "ADMIN" && membership.role !== "OWNER")) {
        throw new AppError("Only ADMIN or OWNER can delete a team", 403);
    }

    await prisma.team.delete({ where: { id: teamId } });

    return { message: "Team deleted successfully" };
};

export const generateInviteLinkService = async (teamId: string, requestingUserId: string) => {
    const membership = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId: requestingUserId, teamId } },
    });

    if (!membership || (membership.role !== "ADMIN" && membership.role !== "OWNER")) {
        throw new AppError("Only ADMIN or OWNER can generate invite links", 403);
    }

    const token = nanoid(24);
    await prisma.invite.create({
        data: {
            token,
            teamId,
            expiresAt: new Date(Date.now() + 86400000), // 24 hours
        },
    });

    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
    const url = `${frontendUrl}/teams/${teamId}/${token}`;

    return url;
};

export const acceptInviteLinkService = async (token: string, userId: string) => {
    const invite = await prisma.invite.findUnique({ where: { token } });

    if (!invite) {
        throw new AppError("Invalid invite token", 400);
    }

    if (invite.used) {
        throw new AppError("Invite link has already been used", 400);
    }

    if (!invite.expiresAt || invite.expiresAt < new Date()) {
        throw new AppError("Invite link has expired", 400);
    }

    const exists = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId, teamId: invite.teamId } },
    });

    if (exists) {
        return { message: "You are already a member of this team" };
    }

    await prisma.teamMember.create({
        data: { userId, teamId: invite.teamId, role: "MEMBER" },
    });

    return { message: "Successfully joined the team!" };
};

export const removeMemberService = async (
    teamId: string,
    memberId: string,
    requestingUserId: string,
) => {
    const requester = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId: requestingUserId, teamId } },
    });

    if (!requester || (requester.role !== "ADMIN" && requester.role !== "OWNER")) {
        throw new AppError("Only ADMIN or OWNER can remove members", 403);
    }

    const target = await prisma.teamMember.findUnique({
        where: { id: memberId },
    });

    if (!target) {
        throw new AppError("Member not found", 404);
    }

    if (target.teamId !== teamId) {
        throw new AppError("Member does not belong to this team", 400);
    }

    if (target.userId === requestingUserId) {
        throw new AppError("You cannot remove yourself", 400);
    }

    await prisma.teamMember.delete({ where: { id: memberId } });

    return { message: "Member removed successfully" };
};

export const updateMemberRoleService = async (
    teamId: string,
    memberId: string,
    role: string,
    requestingUserId: string,
) => {
    const requester = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId: requestingUserId, teamId } },
    });

    if (!requester || (requester.role !== "ADMIN" && requester.role !== "OWNER")) {
        throw new AppError("Only ADMIN or OWNER can update roles", 403);
    }

    const target = await prisma.teamMember.findUnique({
        where: { id: memberId },
    });

    if (!target) {
        throw new AppError("Member not found", 404);
    }

    if (target.teamId !== teamId) {
        throw new AppError("Member does not belong to this team", 400);
    }

    const updated = await prisma.teamMember.update({
        where: { id: memberId },
        data: { role: role as "OWNER" | "ADMIN" | "MEMBER" | "VIEWER" },
        include: {
            user: {
                select: { id: true, name: true, email: true, profileImage: true },
            },
        },
    });

    return updated;
};

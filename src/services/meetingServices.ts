/**
 * Meeting Services
 *
 * Business logic for meeting operations.
 * All functions throw AppError on validation failures.
 */

import { prisma } from "../utils/prisma.js";
import {
    validationErrors,
    permissionErrors,
    resourceErrors,
    serverErrors,
} from "../utils/ERROR_HANDLING_GUIDE.js";
import logger from "../utils/logger.js";
import type {
    CreateMeetingInput,
    UpdateMeetingInput,
    GetMeetingsQuery,
} from "../validators/meeting.validator.js";

/**
 * Create Meeting
 *
 * @param input - Meeting creation data
 * @param userId - User creating the meeting
 * @returns Created meeting
 * @throws AppError if validation fails
 */
export async function createMeetingService(
    input: CreateMeetingInput,
    userId: string,
) {
    logger.info({
        msg: "Creating meeting",
        teamId: input.teamId,
        userId,
    });

    // Verify team exists
    const team = await prisma.team.findUnique({
        where: { id: input.teamId },
    });

    if (!team) {
        throw resourceErrors.not_found("Team");
    }

    // Verify user is member of team with appropriate role
    const memberRole = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId, teamId: input.teamId } },
    });

    if (
        !memberRole ||
        !["OWNER", "ADMIN", "MEMBER"].includes(memberRole.role)
    ) {
        throw permissionErrors.insufficient_permissions(
            "create meetings in this team",
        );
    }

    // Validate scheduled time is in the future
    if (new Date(input.scheduledAt) < new Date()) {
        throw validationErrors.validation_error(
            "Meeting must be scheduled for a future date",
        );
    }

    try {
        const meeting = await prisma.meeting.create({
            data: {
                title: input.title,
                description: input.description || null,
                scheduledAt: new Date(input.scheduledAt),
                teamId: input.teamId,
                userId,
                status: "SCHEDULED",
            },
        });

        logger.info({
            msg: "Meeting created successfully",
            meetingId: meeting.id,
            teamId: input.teamId,
        });

        return meeting;
    } catch (error) {
        throw serverErrors.internal("Failed to create meeting");
    }
}

/**
 * Get Team Meetings
 *
 * @param teamId - Team ID
 * @param userId - User requesting (for permission check)
 * @param query - Pagination and filtering options
 * @returns Paginated meetings list
 */
export async function getMeetingsService(
    teamId: string,
    userId: string,
    query: GetMeetingsQuery,
) {
    logger.info({
        msg: "Fetching meetings",
        teamId,
        userId,
        page: query.page,
    });

    // Verify user is member of team
    const memberRole = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId, teamId } },
    });

    if (!memberRole) {
        throw permissionErrors.insufficient_permissions(
            "view meetings in this team",
        );
    }

    const skip = (query.page - 1) * query.pageSize;

    // Build where clause
    const where: any = { teamId };
    if (query.status) {
        where.status = query.status;
    }

    try {
        const [meetings, total] = await Promise.all([
            prisma.meeting.findMany({
                where,
                skip,
                take: query.pageSize,
                orderBy: { scheduledAt: "desc" },
                include: {
                    createdBy: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            profileImage: true,
                        },
                    },
                },
            }),
            prisma.meeting.count({ where }),
        ]);

        return {
            data: meetings,
            pagination: {
                total,
                page: query.page,
                pageSize: query.pageSize,
                totalPages: Math.ceil(total / query.pageSize),
            },
        };
    } catch (error) {
        throw serverErrors.internal("Failed to fetch meetings");
    }
}

/**
 * Get Meeting by ID
 *
 * @param meetingId - Meeting ID
 * @param userId - User requesting (for permission check)
 * @returns Meeting details
 */
export async function getMeetingService(meetingId: string, userId: string) {
    logger.info({
        msg: "Fetching meeting",
        meetingId,
        userId,
    });

    const meeting = await prisma.meeting.findUnique({
        where: { id: meetingId },
        include: {
            createdBy: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    profileImage: true,
                },
            },
            team: true,
        },
    });

    if (!meeting) {
        throw resourceErrors.not_found("Meeting");
    }

    // Verify user is member of team
    const memberRole = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId, teamId: meeting.teamId } },
    });

    if (!memberRole) {
        throw permissionErrors.insufficient_permissions("view this meeting");
    }

    return meeting;
}

/**
 * Update Meeting
 *
 * @param meetingId - Meeting ID to update
 * @param userId - User updating (must be creator)
 * @param input - Update data
 * @returns Updated meeting
 */
export async function updateMeetingService(
    meetingId: string,
    userId: string,
    input: UpdateMeetingInput,
) {
    logger.info({
        msg: "Updating meeting",
        meetingId,
        userId,
    });

    // Verify meeting exists
    const meeting = await prisma.meeting.findUnique({
        where: { id: meetingId },
    });

    if (!meeting) {
        throw resourceErrors.not_found("Meeting");
    }

    // Only creator or team admin can update
    const memberRole = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId, teamId: meeting.teamId } },
    });

    if (
        meeting.userId !== userId &&
        !["OWNER", "ADMIN"].includes(memberRole?.role || "")
    ) {
        throw permissionErrors.insufficient_permissions("update this meeting");
    }

    // Validate scheduled time if provided
    if (input.scheduledAt && new Date(input.scheduledAt) < new Date()) {
        throw validationErrors.validation_error(
            "Meeting must be scheduled for a future date",
        );
    }

    try {
        const updated = await prisma.meeting.update({
            where: { id: meetingId },
            data: {
                ...(input.title && { title: input.title }),
                ...(input.description !== undefined && {
                    description: input.description,
                }),
                ...(input.scheduledAt && {
                    scheduledAt: new Date(input.scheduledAt),
                }),
                ...(input.status && { status: input.status }),
            },
        });

        logger.info({
            msg: "Meeting updated successfully",
            meetingId,
        });

        return updated;
    } catch (error) {
        throw serverErrors.internal("Failed to update meeting");
    }
}

/**
 * Delete Meeting
 *
 * @param meetingId - Meeting ID to delete
 * @param userId - User deleting (must be creator or admin)
 * @returns Success response
 */
export async function deleteMeetingService(meetingId: string, userId: string) {
    logger.info({
        msg: "Deleting meeting",
        meetingId,
        userId,
    });

    // Verify meeting exists
    const meeting = await prisma.meeting.findUnique({
        where: { id: meetingId },
    });

    if (!meeting) {
        throw resourceErrors.not_found("Meeting");
    }

    // Only creator or team admin can delete
    const memberRole = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId, teamId: meeting.teamId } },
    });

    if (
        meeting.userId !== userId &&
        !["OWNER", "ADMIN"].includes(memberRole?.role || "")
    ) {
        throw permissionErrors.insufficient_permissions("delete this meeting");
    }

    try {
        // Delete notes and notifications associated with meeting
        await prisma.note.deleteMany({
            where: { meetingId },
        });

        await prisma.notification.deleteMany({
            where: { meetingId },
        });

        // Delete meeting
        await prisma.meeting.delete({
            where: { id: meetingId },
        });

        logger.info({
            msg: "Meeting deleted successfully",
            meetingId,
            teamId: meeting.teamId,
        });

        return { success: true };
    } catch (error) {
        throw serverErrors.internal("Failed to delete meeting");
    }
}

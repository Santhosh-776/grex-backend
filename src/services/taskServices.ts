import { prisma } from "../utils/prisma.js";
import {
    validationErrors,
    permissionErrors,
    resourceErrors,
    serverErrors,
} from "../utils/ERROR_HANDLING_GUIDE.js";
import logger from "../utils/logger.js";
import type {
    CreateTaskInput,
    UpdateTaskInput,
    UpdateTaskStatusInput,
} from "../validators/task.validator.js";

/**
 * Check if the user is a member of the team
 */
async function checkTeamMembership(teamId: string, userId: string) {
    const membership = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId, teamId } },
    });
    if (!membership) {
        throw permissionErrors.insufficient_permissions("access tasks in this team");
    }
    return membership;
}

export async function createTaskService(
    teamId: string,
    input: CreateTaskInput,
    requestingUserId: string
) {
    logger.info({
        msg: "Creating task",
        teamId,
        input,
        requestingUserId,
    });

    // Verify team exists
    const team = await prisma.team.findUnique({
        where: { id: teamId },
    });
    if (!team) {
        throw resourceErrors.not_found("Team");
    }

    // Verify creator is member of the team
    await checkTeamMembership(teamId, requestingUserId);

    // Verify assignee is member of the team
    const assigneeMembership = await prisma.teamMember.findUnique({
        where: { userId_teamId: { userId: input.userId, teamId } },
    });
    if (!assigneeMembership) {
        throw validationErrors.validation_error("Assignee must be a member of the team");
    }

    try {
        const task = await prisma.task.create({
            data: {
                teamId,
                userId: input.userId,
                title: input.title,
                description: input.description ?? null,
                dueDate: new Date(input.dueDate),
                status: input.status,
                priority: input.priority,
            },
            include: {
                assignedTo: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        profileImage: true,
                    },
                },
            },
        });

        logger.info({
            msg: "Task created successfully",
            taskId: task.id,
        });

        return task;
    } catch (error) {
        logger.error({ msg: "Failed to create task", error });
        throw serverErrors.internal("Failed to create task");
    }
}

export async function getTasksService(teamId: string, requestingUserId: string) {
    logger.info({
        msg: "Fetching tasks",
        teamId,
        requestingUserId,
    });

    // Verify requesting user is member of team
    await checkTeamMembership(teamId, requestingUserId);

    try {
        const tasks = await prisma.task.findMany({
            where: { teamId },
            include: {
                assignedTo: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        profileImage: true,
                    },
                },
            },
            orderBy: {
                dueDate: "asc",
            },
        });

        return tasks;
    } catch (error) {
        logger.error({ msg: "Failed to fetch tasks", error });
        throw serverErrors.internal("Failed to fetch tasks");
    }
}

export async function updateTaskService(
    teamId: string,
    taskId: string,
    input: UpdateTaskInput,
    requestingUserId: string
) {
    logger.info({
        msg: "Updating task",
        teamId,
        taskId,
        input,
        requestingUserId,
    });

    // Verify user is member of the team
    await checkTeamMembership(teamId, requestingUserId);

    // Verify task exists and belongs to the team
    const task = await prisma.task.findUnique({
        where: { id: taskId },
    });
    if (!task || task.teamId !== teamId) {
        throw resourceErrors.not_found("Task");
    }

    // If assignee is being updated, verify assignee is member of the team
    if (input.userId) {
        const assigneeMembership = await prisma.teamMember.findUnique({
            where: { userId_teamId: { userId: input.userId, teamId } },
        });
        if (!assigneeMembership) {
            throw validationErrors.validation_error("Assignee must be a member of the team");
        }
    }

    try {
        const updatedTask = await prisma.task.update({
            where: { id: taskId },
            data: {
                ...(input.title && { title: input.title }),
                ...(input.description !== undefined && { description: input.description ?? null }),
                ...(input.dueDate && { dueDate: new Date(input.dueDate) }),
                ...(input.userId && { userId: input.userId }),
                ...(input.priority && { priority: input.priority }),
                ...(input.status && { status: input.status }),
            },
            include: {
                assignedTo: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        profileImage: true,
                    },
                },
            },
        });

        logger.info({
            msg: "Task updated successfully",
            taskId,
        });

        return updatedTask;
    } catch (error) {
        logger.error({ msg: "Failed to update task", error });
        throw serverErrors.internal("Failed to update task");
    }
}

export async function updateTaskStatusService(
    teamId: string,
    taskId: string,
    input: UpdateTaskStatusInput,
    requestingUserId: string
) {
    logger.info({
        msg: "Updating task status",
        teamId,
        taskId,
        status: input.status,
        requestingUserId,
    });

    // Verify user is member of the team
    await checkTeamMembership(teamId, requestingUserId);

    // Verify task exists and belongs to the team
    const task = await prisma.task.findUnique({
        where: { id: taskId },
    });
    if (!task || task.teamId !== teamId) {
        throw resourceErrors.not_found("Task");
    }

    try {
        const updatedTask = await prisma.task.update({
            where: { id: taskId },
            data: {
                status: input.status,
            },
            include: {
                assignedTo: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        profileImage: true,
                    },
                },
            },
        });

        logger.info({
            msg: "Task status updated successfully",
            taskId,
        });

        return updatedTask;
    } catch (error) {
        logger.error({ msg: "Failed to update task status", error });
        throw serverErrors.internal("Failed to update task status");
    }
}

export async function deleteTaskService(
    teamId: string,
    taskId: string,
    requestingUserId: string
) {
    logger.info({
        msg: "Deleting task",
        teamId,
        taskId,
        requestingUserId,
    });

    // Verify user is member of the team
    await checkTeamMembership(teamId, requestingUserId);

    // Verify task exists and belongs to the team
    const task = await prisma.task.findUnique({
        where: { id: taskId },
    });
    if (!task || task.teamId !== teamId) {
        throw resourceErrors.not_found("Task");
    }

    try {
        // Delete any notifications referring to this task first
        await prisma.notification.deleteMany({
            where: { taskId },
        });

        await prisma.task.delete({
            where: { id: taskId },
        });

        logger.info({
            msg: "Task deleted successfully",
            taskId,
        });

        return { success: true };
    } catch (error) {
        logger.error({ msg: "Failed to delete task", error });
        throw serverErrors.internal("Failed to delete task");
    }
}

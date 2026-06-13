import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { validationErrors, authErrors } from "../utils/ERROR_HANDLING_GUIDE.js";
import {
    createTaskService,
    getTasksService,
    updateTaskService,
    updateTaskStatusService,
    deleteTaskService,
} from "../services/taskServices.js";
import {
    createTaskSchema,
    updateTaskSchema,
    updateTaskStatusSchema,
} from "../validators/task.validator.js";
import { broadcastTeamEvent } from "../websocket/socket-handler.js";

/**
 * POST /api/v1/teams/:teamId/tasks
 * Create a new task
 */
export const createTask = asyncHandler(async (req: Request, res: Response) => {
    const teamId = (Array.isArray(req.params.teamId) ? req.params.teamId[0] : req.params.teamId) as string;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized();
    }

    const validation = createTaskSchema.safeParse(req.body);
    if (!validation.success) {
        throw validationErrors.validation_error(
            validation.error.issues[0]?.message || "Invalid task data"
        );
    }

    const task = await createTaskService(teamId, validation.data, userId);
    
    // Broadcast the task creation event
    broadcastTeamEvent(teamId, "task:changed", { taskId: task.id, type: "create" });

    sendResponse(res, 201, task, "Task created successfully");
});

/**
 * GET /api/v1/teams/:teamId/tasks
 * Get all tasks for a team
 */
export const getTasks = asyncHandler(async (req: Request, res: Response) => {
    const teamId = (Array.isArray(req.params.teamId) ? req.params.teamId[0] : req.params.teamId) as string;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized();
    }

    const tasks = await getTasksService(teamId, userId);
    sendResponse(res, 200, tasks, "Tasks retrieved successfully");
});

/**
 * PATCH /api/v1/teams/:teamId/tasks/:taskId
 * Update a task
 */
export const updateTask = asyncHandler(async (req: Request, res: Response) => {
    const teamId = (Array.isArray(req.params.teamId) ? req.params.teamId[0] : req.params.teamId) as string;
    const taskId = (Array.isArray(req.params.taskId) ? req.params.taskId[0] : req.params.taskId) as string;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized();
    }

    const validation = updateTaskSchema.safeParse(req.body);
    if (!validation.success) {
        throw validationErrors.validation_error(
            validation.error.issues[0]?.message || "Invalid update data"
        );
    }

    const updated = await updateTaskService(teamId, taskId, validation.data, userId);
    
    // Broadcast the task update event
    broadcastTeamEvent(teamId, "task:changed", { taskId, type: "update" });

    sendResponse(res, 200, updated, "Task updated successfully");
});

/**
 * PATCH /api/v1/teams/:teamId/tasks/:taskId/status
 * Update only task status
 */
export const updateTaskStatus = asyncHandler(async (req: Request, res: Response) => {
    const teamId = (Array.isArray(req.params.teamId) ? req.params.teamId[0] : req.params.teamId) as string;
    const taskId = (Array.isArray(req.params.taskId) ? req.params.taskId[0] : req.params.taskId) as string;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized();
    }

    const validation = updateTaskStatusSchema.safeParse(req.body);
    if (!validation.success) {
        throw validationErrors.validation_error(
            validation.error.issues[0]?.message || "Invalid status data"
        );
    }

    const updated = await updateTaskStatusService(teamId, taskId, validation.data, userId);
    
    // Broadcast the task status update event
    broadcastTeamEvent(teamId, "task:changed", { taskId, type: "status" });

    sendResponse(res, 200, updated, "Task status updated successfully");
});

/**
 * DELETE /api/v1/teams/:teamId/tasks/:taskId
 * Delete a task
 */
export const deleteTask = asyncHandler(async (req: Request, res: Response) => {
    const teamId = (Array.isArray(req.params.teamId) ? req.params.teamId[0] : req.params.teamId) as string;
    const taskId = (Array.isArray(req.params.taskId) ? req.params.taskId[0] : req.params.taskId) as string;
    const userId = req.authUser?.id;

    if (!userId) {
        throw authErrors.unauthorized();
    }

    await deleteTaskService(teamId, taskId, userId);
    
    // Broadcast the task deletion event
    broadcastTeamEvent(teamId, "task:changed", { taskId, type: "delete" });

    sendResponse(res, 200, null, "Task deleted successfully");
});

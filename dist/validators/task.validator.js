import { z } from "zod";
export const createTaskSchema = z.object({
    title: z
        .string()
        .min(1, "Title is required")
        .max(255, "Title must be less than 255 characters")
        .trim(),
    description: z
        .string()
        .max(5000, "Description must be less than 5000 characters")
        .optional()
        .nullable(),
    dueDate: z.coerce.date(),
    userId: z.string().uuid("Invalid assignee user ID"),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
    status: z.enum(["TODO", "IN_PROGRESS", "REVIEW", "DONE"]).default("TODO"),
});
export const updateTaskSchema = z.object({
    title: z
        .string()
        .min(1, "Title is required")
        .max(255, "Title must be less than 255 characters")
        .trim()
        .optional(),
    description: z
        .string()
        .max(5000, "Description must be less than 5000 characters")
        .optional()
        .nullable(),
    dueDate: z.coerce.date().optional(),
    userId: z.string().uuid("Invalid assignee user ID").optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
    status: z.enum(["TODO", "IN_PROGRESS", "REVIEW", "DONE"]).optional(),
});
export const updateTaskStatusSchema = z.object({
    status: z.enum(["TODO", "IN_PROGRESS", "REVIEW", "DONE"]),
});
//# sourceMappingURL=task.validator.js.map
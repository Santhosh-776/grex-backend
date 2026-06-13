import type { CreateTaskInput, UpdateTaskInput, UpdateTaskStatusInput } from "../validators/task.validator.js";
export declare function createTaskService(teamId: string, input: CreateTaskInput, requestingUserId: string): Promise<{
    assignedTo: {
        name: string;
        id: string;
        email: string;
        profileImage: string | null;
    };
} & {
    id: string;
    userId: string;
    priority: import("../generated/prisma/enums.js").TaskPriority;
    title: string;
    description: string | null;
    teamId: string;
    status: import("../generated/prisma/enums.js").TaskStatus;
    dueDate: Date;
}>;
export declare function getTasksService(teamId: string, requestingUserId: string): Promise<({
    assignedTo: {
        name: string;
        id: string;
        email: string;
        profileImage: string | null;
    };
} & {
    id: string;
    userId: string;
    priority: import("../generated/prisma/enums.js").TaskPriority;
    title: string;
    description: string | null;
    teamId: string;
    status: import("../generated/prisma/enums.js").TaskStatus;
    dueDate: Date;
})[]>;
export declare function updateTaskService(teamId: string, taskId: string, input: UpdateTaskInput, requestingUserId: string): Promise<{
    assignedTo: {
        name: string;
        id: string;
        email: string;
        profileImage: string | null;
    };
} & {
    id: string;
    userId: string;
    priority: import("../generated/prisma/enums.js").TaskPriority;
    title: string;
    description: string | null;
    teamId: string;
    status: import("../generated/prisma/enums.js").TaskStatus;
    dueDate: Date;
}>;
export declare function updateTaskStatusService(teamId: string, taskId: string, input: UpdateTaskStatusInput, requestingUserId: string): Promise<{
    assignedTo: {
        name: string;
        id: string;
        email: string;
        profileImage: string | null;
    };
} & {
    id: string;
    userId: string;
    priority: import("../generated/prisma/enums.js").TaskPriority;
    title: string;
    description: string | null;
    teamId: string;
    status: import("../generated/prisma/enums.js").TaskStatus;
    dueDate: Date;
}>;
export declare function deleteTaskService(teamId: string, taskId: string, requestingUserId: string): Promise<{
    success: boolean;
}>;
//# sourceMappingURL=taskServices.d.ts.map
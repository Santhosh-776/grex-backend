export declare const NotificationType: {
    readonly MEETING_REMINDER: "MEETING_REMINDER";
    readonly MEETING_UPDATE: "MEETING_UPDATE";
    readonly TASK_DUE: "TASK_DUE";
    readonly TASK_ASSIGNED: "TASK_ASSIGNED";
};
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];
export declare const TaskStatus: {
    readonly TODO: "TODO";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly COMPLETED: "COMPLETED";
    readonly OVERDUE: "OVERDUE";
};
export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus];
export declare const Status: {
    readonly SCHEDULED: "SCHEDULED";
    readonly ONGOING: "ONGOING";
    readonly COMPLETED: "COMPLETED";
};
export type Status = (typeof Status)[keyof typeof Status];
export declare const Role: {
    readonly OWNER: "OWNER";
    readonly ADMIN: "ADMIN";
    readonly MEMBER: "MEMBER";
    readonly VIEWER: "VIEWER";
};
export type Role = (typeof Role)[keyof typeof Role];
//# sourceMappingURL=enums.d.ts.map
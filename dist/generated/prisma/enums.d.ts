export declare const Role: {
    readonly OWNER: "OWNER";
    readonly ADMIN: "ADMIN";
    readonly MEMBER: "MEMBER";
    readonly VIEWER: "VIEWER";
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const TaskStatus: {
    readonly TODO: "TODO";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly REVIEW: "REVIEW";
    readonly DONE: "DONE";
};
export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus];
export declare const TaskPriority: {
    readonly LOW: "LOW";
    readonly MEDIUM: "MEDIUM";
    readonly HIGH: "HIGH";
};
export type TaskPriority = (typeof TaskPriority)[keyof typeof TaskPriority];
export declare const Status: {
    readonly SCHEDULED: "SCHEDULED";
    readonly ONGOING: "ONGOING";
    readonly COMPLETED: "COMPLETED";
};
export type Status = (typeof Status)[keyof typeof Status];
export declare const RsvpStatus: {
    readonly PENDING: "PENDING";
    readonly ACCEPTED: "ACCEPTED";
    readonly DECLINED: "DECLINED";
    readonly TENTATIVE: "TENTATIVE";
};
export type RsvpStatus = (typeof RsvpStatus)[keyof typeof RsvpStatus];
export declare const NotificationType: {
    readonly MEETING_REMINDER: "MEETING_REMINDER";
    readonly MEETING_UPDATE: "MEETING_UPDATE";
    readonly TASK_DUE: "TASK_DUE";
    readonly TASK_ASSIGNED: "TASK_ASSIGNED";
    readonly MENTION: "MENTION";
    readonly NEW_MESSAGE: "NEW_MESSAGE";
};
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];
//# sourceMappingURL=enums.d.ts.map
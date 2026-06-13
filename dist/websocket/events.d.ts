/**
 * WebSocket Event Types
 *
 * Define all real-time events that can be sent/received over WebSocket.
 * Events follow the pattern: domain:action (e.g., team:member-joined)
 */
export interface TeamMemberJoinedEvent {
    teamId: string;
    memberId: string;
    userId: string;
    role: "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";
    userName: string;
}
export interface TeamMemberLeftEvent {
    teamId: string;
    memberId: string;
    userId: string;
}
export interface TeamMemberRoleChangedEvent {
    teamId: string;
    memberId: string;
    userId: string;
    newRole: "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";
    oldRole: "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";
}
export interface TeamUpdatedEvent {
    teamId: string;
    name?: string;
    description?: string;
    updatedAt: Date;
}
export interface MeetingStartedEvent {
    meetingId: string;
    teamId: string;
    title: string;
    startTime: Date;
}
export interface MeetingEndedEvent {
    meetingId: string;
    teamId: string;
}
export interface MeetingUpdatedEvent {
    meetingId: string;
    teamId: string;
    title?: string;
    description?: string;
    startTime?: Date;
    endTime?: Date;
}
export interface MessageSentEvent {
    messageId: string;
    teamId?: string;
    meetingId?: string;
    userId: string;
    userName: string;
    content: string;
    timestamp: Date;
}
export interface MessageDeletedEvent {
    messageId: string;
    teamId?: string;
    meetingId?: string;
}
export interface NotificationEvent {
    notificationId: string;
    userId: string;
    type: "team-invite" | "member-joined" | "meeting-started" | "message-received";
    data: Record<string, any>;
    createdAt: Date;
}
export interface UserPresenceEvent {
    userId: string;
    userName: string;
    status: "online" | "offline" | "away";
    teamId?: string;
    timestamp: Date;
}
export declare const SOCKET_EVENTS: {
    CONNECT: string;
    DISCONNECT: string;
    ERROR: string;
    AUTH: string;
    AUTH_SUCCESS: string;
    AUTH_FAILED: string;
    TEAM_MEMBER_JOINED: string;
    TEAM_MEMBER_LEFT: string;
    TEAM_MEMBER_ROLE_CHANGED: string;
    TEAM_UPDATED: string;
    MEETING_STARTED: string;
    MEETING_ENDED: string;
    MEETING_UPDATED: string;
    MESSAGE_SENT: string;
    MESSAGE_DELETED: string;
    NOTIFICATION: string;
    USER_ONLINE: string;
    USER_OFFLINE: string;
    USER_AWAY: string;
    JOIN_ROOM: string;
    LEAVE_ROOM: string;
};
export declare const ROOM_NAMES: {
    PERSONAL: (userId: string) => string;
    TEAM: (teamId: string) => string;
    MEETING: (meetingId: string) => string;
    ADMIN: string;
};
//# sourceMappingURL=events.d.ts.map
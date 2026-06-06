/**
 * WebSocket Event Types
 * 
 * Define all real-time events that can be sent/received over WebSocket.
 * Events follow the pattern: domain:action (e.g., team:member-joined)
 */

// ================================================================
// TEAM EVENTS
// ================================================================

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

// ================================================================
// MEETING EVENTS
// ================================================================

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

// ================================================================
// MESSAGE EVENTS
// ================================================================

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

// ================================================================
// NOTIFICATION EVENTS
// ================================================================

export interface NotificationEvent {
    notificationId: string;
    userId: string;
    type: "team-invite" | "member-joined" | "meeting-started" | "message-received";
    data: Record<string, any>;
    createdAt: Date;
}

// ================================================================
// USER EVENTS
// ================================================================

export interface UserPresenceEvent {
    userId: string;
    userName: string;
    status: "online" | "offline" | "away";
    teamId?: string;
    timestamp: Date;
}

// ================================================================
// SOCKET.IO EVENT NAMES
// ================================================================

export const SOCKET_EVENTS = {
    // Connection
    CONNECT: "connect",
    DISCONNECT: "disconnect",
    ERROR: "error",

    // Authentication
    AUTH: "auth",
    AUTH_SUCCESS: "auth:success",
    AUTH_FAILED: "auth:failed",

    // Team events
    TEAM_MEMBER_JOINED: "team:member-joined",
    TEAM_MEMBER_LEFT: "team:member-left",
    TEAM_MEMBER_ROLE_CHANGED: "team:member-role-changed",
    TEAM_UPDATED: "team:updated",

    // Meeting events
    MEETING_STARTED: "meeting:started",
    MEETING_ENDED: "meeting:ended",
    MEETING_UPDATED: "meeting:updated",

    // Message events
    MESSAGE_SENT: "message:sent",
    MESSAGE_DELETED: "message:deleted",

    // Notification events
    NOTIFICATION: "notification",

    // User presence
    USER_ONLINE: "user:online",
    USER_OFFLINE: "user:offline",
    USER_AWAY: "user:away",

    // Join/Leave room
    JOIN_ROOM: "room:join",
    LEAVE_ROOM: "room:leave",
};

// ================================================================
// ROOM NAMES
// ================================================================

export const ROOM_NAMES = {
    // Personal notifications room
    PERSONAL: (userId: string) => `personal:${userId}`,

    // Team room (all team events)
    TEAM: (teamId: string) => `team:${teamId}`,

    // Team members in a meeting
    MEETING: (meetingId: string) => `meeting:${meetingId}`,

    // Admin room for system events
    ADMIN: "admin",
};

/**
 * WebSocket Event Types
 *
 * Define all real-time events that can be sent/received over WebSocket.
 * Events follow the pattern: domain:action (e.g., team:member-joined)
 */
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
    PERSONAL: (userId) => `personal:${userId}`,
    // Team room (all team events)
    TEAM: (teamId) => `team:${teamId}`,
    // Team members in a meeting
    MEETING: (meetingId) => `meeting:${meetingId}`,
    // Admin room for system events
    ADMIN: "admin",
};
//# sourceMappingURL=events.js.map
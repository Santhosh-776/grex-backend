/**
 * WebSocket Server Handler
 *
 * Sets up Socket.IO server with:
 * - JWT authentication
 * - Room-based event broadcasting
 * - Presence tracking
 * - Automatic cleanup on disconnect
 */
import { Server as HTTPServer } from "http";
import { Server as SocketIOServer } from "socket.io";
export interface SocketIOConfig {
    cors: {
        origin: string | string[];
        credentials: boolean;
    };
    reconnection: boolean;
    reconnectionDelay: number;
    reconnectionDelayMax: number;
    reconnectionAttempts: number;
}
/**
 * Initialize Socket.IO server
 *
 * @param httpServer - HTTP server instance from Express
 * @param config - Socket.IO configuration
 * @returns Initialized Socket.IO server
 */
export declare function initializeSocketIO(httpServer: HTTPServer, config: SocketIOConfig): SocketIOServer;
/**
 * Broadcast event to team room
 */
export declare function broadcastToTeam(io: SocketIOServer, teamId: string, eventName: string, data: any): void;
/**
 * Broadcast event to team room without passing io instance
 */
export declare function broadcastTeamEvent(teamId: string, eventName: string, data: any): void;
/**
 * Broadcast event to meeting room
 */
export declare function broadcastToMeeting(io: SocketIOServer, meetingId: string, eventName: string, data: any): void;
/**
 * Send notification to specific user
 */
export declare function sendNotification(io: SocketIOServer, userId: string, eventName: string, data: any): void;
/**
 * Send notification to specific user without passing io instance
 */
export declare function sendUserNotificationEvent(userId: string, eventName: string, data: any): void;
//# sourceMappingURL=socket-handler.d.ts.map
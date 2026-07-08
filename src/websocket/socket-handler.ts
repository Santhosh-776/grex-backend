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
import { Server as SocketIOServer, Socket } from "socket.io";
import { JwtUtil } from "../utils/jwt.utils.js";
import { SOCKET_EVENTS, ROOM_NAMES } from "./events.js";
import logger from "../utils/logger.js";

let ioInstance: SocketIOServer | null = null;

interface AuthenticatedSocket extends Socket {
    userId?: string;
    email?: string;
}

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
export function initializeSocketIO(
    httpServer: HTTPServer,
    config: SocketIOConfig,
): SocketIOServer {
    const io = new SocketIOServer(httpServer, {
        cors: config.cors,
        transports: ["websocket", "polling"],
    });
    ioInstance = io;

    // Middleware: Authenticate socket connections
    io.use((socket: AuthenticatedSocket, next) => {
        authenticateSocket(socket, next);
    });

    // Connection handler
    io.on(SOCKET_EVENTS.CONNECT, (socket: AuthenticatedSocket) => {
        handleConnection(socket, io);
    });

    logger.info({
        msg: "Socket.IO initialized",
        transports: ["websocket", "polling"],
    });

    return io;
}

function getCookie(cookieString: string | undefined, name: string): string | undefined {
    if (!cookieString) return undefined;
    const match = cookieString.match(new RegExp("(^| )" + name + "=([^;]+)"));
    return match && match[2] ? decodeURIComponent(match[2]) : undefined;
}

/**
 * Authenticate socket connection using JWT
 */
function authenticateSocket(
    socket: AuthenticatedSocket,
    next: (err?: Error) => void,
): void {
    const cookieToken = getCookie(socket.handshake.headers.cookie, "auth-token");
    const token =
        socket.handshake.auth.token ||
        socket.handshake.headers.authorization?.split(" ")[1] ||
        cookieToken;

    if (!token) {
        logger.warn({
            msg: "Socket connection attempt without token",
            socketId: socket.id,
        });
        next(new Error("Authentication error: No token provided"));
        return;
    }

    try {
        const decoded = JwtUtil.verifyToken(token);
        socket.userId = decoded.id;
        socket.email = decoded.email;

        logger.info({
            msg: "Socket authenticated",
            socketId: socket.id,
            userId: decoded.id,
        });

        next();
    } catch (error) {
        logger.warn({
            msg: "Socket authentication failed",
            socketId: socket.id,
            error: error instanceof Error ? error.message : String(error),
        });
        next(new Error("Authentication error: Invalid token"));
    }
}

/**
 * Handle new socket connection
 */
function handleConnection(
    socket: AuthenticatedSocket,
    io: SocketIOServer,
): void {
    const userId = socket.userId!;
    const socketId = socket.id;

    logger.info({
        msg: "Socket connected",
        socketId,
        userId,
    });

    // Join personal notification room
    socket.join(ROOM_NAMES.PERSONAL(userId));

    // Send auth success event
    socket.emit(SOCKET_EVENTS.AUTH_SUCCESS, {
        socketId,
        userId,
        message: "Authenticated successfully",
    });

    // ====== Room Join/Leave Handlers ======

    socket.on(
        SOCKET_EVENTS.JOIN_ROOM,
        (data: { teamId?: string; meetingId?: string }) => {
            handleJoinRoom(socket, data);
        },
    );

    socket.on(
        SOCKET_EVENTS.LEAVE_ROOM,
        (data: { teamId?: string; meetingId?: string }) => {
            handleLeaveRoom(socket, data);
        },
    );

    // ====== Disconnect Handler ======

    socket.on(SOCKET_EVENTS.DISCONNECT, () => {
        handleDisconnect(socket, io);
    });

    // ====== Error Handler ======

    socket.on(SOCKET_EVENTS.ERROR, (error: Error) => {
        logger.error({
            msg: "Socket error",
            socketId,
            userId,
            error: error.message,
        });
    });
}

/**
 * Handle socket joining a room (team or meeting)
 */
function handleJoinRoom(
    socket: AuthenticatedSocket,
    data: { teamId?: string; meetingId?: string },
): void {
    const userId = socket.userId!;

    if (data.teamId) {
        const teamRoom = ROOM_NAMES.TEAM(data.teamId);
        socket.join(teamRoom);

        logger.info({
            msg: "Socket joined team room",
            socketId: socket.id,
            userId,
            teamId: data.teamId,
        });
    }

    if (data.meetingId) {
        const meetingRoom = ROOM_NAMES.MEETING(data.meetingId);
        socket.join(meetingRoom);

        logger.info({
            msg: "Socket joined meeting room",
            socketId: socket.id,
            userId,
            meetingId: data.meetingId,
        });
    }
}

/**
 * Handle socket leaving a room (team or meeting)
 */
function handleLeaveRoom(
    socket: AuthenticatedSocket,
    data: { teamId?: string; meetingId?: string },
): void {
    const userId = socket.userId!;

    if (data.teamId) {
        const teamRoom = ROOM_NAMES.TEAM(data.teamId);
        socket.leave(teamRoom);

        logger.info({
            msg: "Socket left team room",
            socketId: socket.id,
            userId,
            teamId: data.teamId,
        });
    }

    if (data.meetingId) {
        const meetingRoom = ROOM_NAMES.MEETING(data.meetingId);
        socket.leave(meetingRoom);

        logger.info({
            msg: "Socket left meeting room",
            socketId: socket.id,
            userId,
            meetingId: data.meetingId,
        });
    }
}

/**
 * Handle socket disconnection
 */
function handleDisconnect(
    socket: AuthenticatedSocket,
    io: SocketIOServer,
): void {
    const userId = socket.userId;
    const socketId = socket.id;

    logger.info({
        msg: "Socket disconnected",
        socketId,
        userId,
    });

    // Broadcast offline status
    if (userId) {
        io.to(ROOM_NAMES.PERSONAL(userId)).emit(SOCKET_EVENTS.USER_OFFLINE, {
            userId,
            timestamp: new Date(),
        });
    }
}

/**
 * Broadcast event to team room
 */
export function broadcastToTeam(
    io: SocketIOServer,
    teamId: string,
    eventName: string,
    data: any,
): void {
    io.to(ROOM_NAMES.TEAM(teamId)).emit(eventName, data);

    logger.info({
        msg: "Broadcast to team",
        event: eventName,
        teamId,
    });
}

/**
 * Broadcast event to team room without passing io instance
 */
export function broadcastTeamEvent(
    teamId: string,
    eventName: string,
    data: any,
): void {
    if (ioInstance) {
        ioInstance.to(ROOM_NAMES.TEAM(teamId)).emit(eventName, data);
        logger.info({
            msg: "Broadcast team event (helper)",
            event: eventName,
            teamId,
        });
    }
}

/**
 * Broadcast event to meeting room
 */
export function broadcastToMeeting(
    io: SocketIOServer,
    meetingId: string,
    eventName: string,
    data: any,
): void {
    io.to(ROOM_NAMES.MEETING(meetingId)).emit(eventName, data);

    logger.info({
        msg: "Broadcast to meeting",
        event: eventName,
        meetingId,
    });
}

/**
 * Send notification to specific user
 */
export function sendNotification(
    io: SocketIOServer,
    userId: string,
    eventName: string,
    data: any,
): void {
    io.to(ROOM_NAMES.PERSONAL(userId)).emit(eventName, data);

    logger.info({
        msg: "Notification sent",
        event: eventName,
        userId,
    });
}

/**
 * Send notification to specific user without passing io instance
 */
export function sendUserNotificationEvent(
    userId: string,
    eventName: string,
    data: any,
): void {
    if (ioInstance) {
        ioInstance.to(ROOM_NAMES.PERSONAL(userId)).emit(eventName, data);
        logger.info({
            msg: "Notification sent (helper)",
            event: eventName,
            userId,
        });
    }
}

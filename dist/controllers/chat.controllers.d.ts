import type { Request, Response } from "express";
/**
 * GET /api/v1/teams/:teamId/channels
 */
export declare const getChannels: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * POST /api/v1/teams/:teamId/channels
 */
export declare const createChannel: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * GET /api/v1/teams/:teamId/channels/:channelId/messages
 */
export declare const getMessages: (req: Request, res: Response, next: import("express").NextFunction) => void;
/**
 * POST /api/v1/teams/:teamId/channels/:channelId/messages
 */
export declare const sendMessage: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const deleteMessage: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const togglePinMessage: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const toggleReaction: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const markMessagesRead: (req: Request, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=chat.controllers.d.ts.map
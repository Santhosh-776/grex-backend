import type { Request, Response } from "express";
export declare const createUser: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const loginUser: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const getUserDetails: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const logoutUser: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const refreshToken: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const oauthCallback: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const forgotPassword: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const verifyResetCode: (req: Request, res: Response, next: import("express").NextFunction) => void;
export declare const resetPassword: (req: Request, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=auth.controllers.d.ts.map
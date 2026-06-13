import type { Request, Response } from "express";

import {
    createJwtTokenService,
    createUserService,
    loginUserService,
} from "../services/auth.services.js";
import logger from "../utils/logger.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { toUserDto, type UserDto } from "../dto/user.dto.js";
import { AppError } from "../utils/AppError.js";

export const createUser = asyncHandler(async (req: Request, res: Response) => {
    const { name, email, password, profileImage } = req.body;

    logger.info({ name, email, profileImage }, "Creating user with the data");

    const user = await createUserService(name, email, password, profileImage);

    const userDto = toUserDto(user);

    logger.info({ userDto }, "User created successfully");

    sendResponse<UserDto>(res, 201, userDto, "User Created Successfully");
});

export const loginUser = asyncHandler(async (req: Request, res: Response) => {
    const { email, password, rememberMe } = req.body;

    logger.info({ email }, "Logging in with the data");

    const user = await loginUserService(email, password);

    const userDto = toUserDto(user);

    const { accessToken, refreshToken, expiresAt } = await createJwtTokenService(userDto, rememberMe);

    logger.info({ userDto }, "User logged in successfully");

    const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax" as const,
    };

    res.cookie("auth-token", accessToken, {
        ...cookieOptions,
        maxAge: 15 * 60 * 1000, // 15 minutes
    });

    res.cookie("refresh-token", refreshToken, {
        ...cookieOptions,
        expires: expiresAt,
    });

    sendResponse<{ user: UserDto }>(
        res,
        200,
        { user: userDto },
        "User Logged In Successfully",
    );
});

export const getUserDetails = asyncHandler(
    async (req: Request, res: Response) => {
        const user = req.authUser;

        if (!user) {
            throw new AppError("User Not Found", 404);
        }

        logger.info(user, "User Details");

        // user is already a UserDto from the JWT middleware
        const userDto = user;

        sendResponse<{ user: UserDto }>(
            res,
            200,
            { user: userDto },
            "User Details Fetched Successfully",
        );
    },
);

export const logoutUser = asyncHandler(async (req: Request, res: Response) => {
    const refreshToken = req.cookies["refresh-token"];
    
    if (refreshToken) {
        // Find and delete the refresh token from the database
        const { prisma } = await import("../utils/prisma.js");
        try {
            await prisma.refreshToken.delete({ where: { token: refreshToken } });
        } catch (error) {
            logger.warn({ error }, "Refresh token not found during logout");
        }
    }

    res.clearCookie("auth-token");
    res.clearCookie("refresh-token");
    sendResponse(res, 200, null, "Logged out successfully");
});

export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
    const token = req.cookies["refresh-token"];

    if (!token) {
        throw new AppError("No refresh token provided", 401);
    }

    const { refreshAccessTokenService } = await import("../services/auth.services.js");
    const { accessToken, userDto } = await refreshAccessTokenService(token);

    res.cookie("auth-token", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 15 * 60 * 1000, // 15 minutes
    });

    sendResponse<{ user: UserDto }>(
        res,
        200,
        { user: userDto },
        "Token Refreshed Successfully",
    );
});

export const oauthCallback = asyncHandler(async (req: Request, res: Response) => {
    // passport.authenticate will attach the user to req.user if successful
    const user = req.user;
    if (!user) {
        return res.redirect("http://localhost:3000/login?error=oauth_failed");
    }

    const userDto = toUserDto(user);

    // Create a token for the user. We'll default to rememberMe = true for OAuth.
    const { accessToken, refreshToken: newRefreshToken, expiresAt } = await createJwtTokenService(userDto, true);

    logger.info({ userDto }, "User logged in via OAuth successfully");

    const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax" as const,
    };

    res.cookie("auth-token", accessToken, {
        ...cookieOptions,
        maxAge: 15 * 60 * 1000, // 15 minutes
    });

    res.cookie("refresh-token", newRefreshToken, {
        ...cookieOptions,
        expires: expiresAt,
    });

    // Redirect back to frontend dashboard
    res.redirect("http://localhost:3000/dashboard");
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
    const { email } = req.body;

    const { generateResetCodeService } = await import("../services/auth.services.js");
    const code = await generateResetCodeService(email);

    if (code) {
        const { sendVerificationCodeEmail } = await import("../utils/email.utils.js");
        // Fire and forget the email sending so the user doesn't wait 10 seconds
        sendVerificationCodeEmail({ to: email, code }).catch((err) => {
            console.error("Background email sending failed:", err);
        });
    }

    sendResponse(res, 200, null, "If an account exists, a verification code has been sent.");
});

export const verifyResetCode = asyncHandler(async (req: Request, res: Response) => {
    const { email, code } = req.body;

    const { verifyResetCodeService } = await import("../services/auth.services.js");
    await verifyResetCodeService(email, code);

    sendResponse(res, 200, null, "Verification code is valid");
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
    const { email, code, newPassword } = req.body;

    const { verifyResetCodeService, resetPasswordService } = await import("../services/auth.services.js");

    // Re-verify the code before resetting
    await verifyResetCodeService(email, code);
    await resetPasswordService(email, newPassword);

    sendResponse(res, 200, null, "Password reset successfully");
});

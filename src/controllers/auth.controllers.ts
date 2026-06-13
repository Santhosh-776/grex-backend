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

    const token = await createJwtTokenService(userDto, rememberMe);

    logger.info({ userDto, token }, "User logged in successfully");

    res.cookie("auth-token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: rememberMe ? 7 * 24 * 60 * 60 * 1000 : 60 * 60 * 1000,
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
        const user = req.user;

        if (!user) {
            throw new AppError("User Not Found", 404);
        }

        logger.info(user, "User Details");

        // Convert the raw user object to a UserDto to match the generic type and remove sensitive fields
        const userDto = toUserDto(user as any);

        sendResponse<{ user: UserDto }>(
            res,
            200,
            { user: userDto },
            "User Details Fetched Successfully",
        );
    },
);

export const logoutUser = asyncHandler(async (req: Request, res: Response) => {
    res.clearCookie("auth-token");
    sendResponse(res, 200, null, "Logged out successfully");
});

export const oauthCallback = asyncHandler(async (req: Request, res: Response) => {
    // passport.authenticate will attach the user to req.user if successful
    const user = req.user;
    if (!user) {
        return res.redirect("http://localhost:3000/login?error=oauth_failed");
    }

    const userDto = toUserDto(user as any); // Type cast safely since it's Prisma user

    // Create a token for the user. We'll default to rememberMe = true for OAuth.
    const token = await createJwtTokenService(userDto, true);

    logger.info({ userDto }, "User logged in via OAuth successfully");

    // Set cookie
    res.cookie("auth-token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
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

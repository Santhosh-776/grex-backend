import { createJwtTokenService, createUserService, loginUserService, } from "../services/auth.services.js";
import logger from "../utils/logger.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { toUserDto } from "../dto/user.dto.js";
import { AppError } from "../utils/AppError.js";
export const createUser = asyncHandler(async (req, res) => {
    const { name, email, password, profileImage } = req.body;
    logger.info({ name, email, profileImage }, "Creating user with the data");
    const user = await createUserService(name, email, password, profileImage);
    const userDto = toUserDto(user);
    logger.info({ userDto }, "User created successfully");
    sendResponse(res, 201, userDto, "User Created Successfully");
});
export const loginUser = asyncHandler(async (req, res) => {
    const { email, password, rememberMe } = req.body;
    logger.info({ email }, "Logging in with the data");
    const user = await loginUserService(email, password);
    const userDto = toUserDto(user);
    const token = await createJwtTokenService(userDto, rememberMe);
    logger.info({ userDto, token }, "User logged in successfully");
    res.cookie("auth-token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: rememberMe ? 7 * 24 * 60 * 60 * 1000 : 60 * 60 * 1000,
    });
    sendResponse(res, 200, { user: userDto }, "User Logged In Successfully");
});
export const getUserDetails = asyncHandler(async (req, res) => {
    const user = req.user;
    if (!user) {
        throw new AppError("User Not Found", 404);
    }
    logger.info(user, "User Details");
    sendResponse(res, 200, { user }, "User Details Fetched Successfully");
});
export const logoutUser = asyncHandler(async (req, res) => {
    res.clearCookie("auth-token");
    sendResponse(res, 200, null, "Logged out successfully");
});
//# sourceMappingURL=auth.controllers.js.map
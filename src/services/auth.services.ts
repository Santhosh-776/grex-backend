import bcrypt from "bcrypt";

import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/AppError.js";
import type { UserDto } from "../dto/user.dto.js";
import { JwtUtil } from "../utils/jwt.utils.js";

export const createUserService = async (
    name: string,
    email: string,
    password: string,
    profileImage?: string,
) => {
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        throw new AppError("User with this email already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    return await prisma.user.create({
        data: {
            email,
            hashedPassword: hashedPassword,
            name,
            profileImage: profileImage ?? null,
        },
    });
};

export const loginUserService = async (email: string, password: string) => {
    const user = await prisma.user.findUnique({
        where: {
            email,
        },
    });

    if (!user || !user.hashedPassword) {
        throw new AppError("Email or password is invalid", 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.hashedPassword);

    if (!isPasswordValid) {
        throw new AppError("Email or password is invalid", 401);
    }

    return user;
};

export const createJwtTokenService = async (
    user: UserDto,
    rememberMe?: boolean,
) => {
    const accessToken = JwtUtil.generateToken({ ...user, rememberMe });
    const refreshToken = JwtUtil.generateRefreshToken();

    const expiresInDays = rememberMe ? 30 : 1;
    const expiresAt = new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000);

    // Save refresh token to database
    await prisma.refreshToken.create({
        data: {
            token: refreshToken,
            userId: user.id,
            expiresAt,
        },
    });

    return { accessToken, refreshToken, expiresAt };
};

export const refreshAccessTokenService = async (refreshToken: string) => {
    if (!refreshToken) {
        throw new AppError("Refresh token not found", 401);
    }

    // Find the token in the database
    const tokenRecord = await prisma.refreshToken.findUnique({
        where: { token: refreshToken },
        include: { user: true },
    });

    if (!tokenRecord) {
        throw new AppError("Invalid refresh token", 401);
    }

    if (tokenRecord.expiresAt < new Date()) {
        // Token expired, delete it
        await prisma.refreshToken.delete({ where: { id: tokenRecord.id } });
        throw new AppError("Refresh token expired", 401);
    }

    // Generate new access token
    const { toUserDto } = await import("../dto/user.dto.js");
    const userDto = toUserDto(tokenRecord.user);
    const accessToken = JwtUtil.generateToken(userDto);

    return { accessToken, userDto };
};
export const generateResetCodeService = async (email: string) => {
    // Check if user exists
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        return null; // Return null if user doesn't exist
    }

    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 mins

    // Save to DB
    await prisma.passwordResetToken.upsert({
        where: { email },
        update: { code, expiresAt, createdAt: new Date() },
        create: { email, code, expiresAt },
    });

    return code;
};

export const verifyResetCodeService = async (email: string, code: string) => {
    const tokenRecord = await prisma.passwordResetToken.findUnique({
        where: { email },
    });

    if (!tokenRecord || tokenRecord.code !== code) {
        throw new AppError("Invalid verification code", 400);
    }

    if (tokenRecord.expiresAt < new Date()) {
        throw new AppError("Verification code has expired", 400);
    }

    return true;
};

export const resetPasswordService = async (email: string, newPassword: string) => {
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
        where: { email },
        data: { hashedPassword },
    });

    // Delete the token so it can't be reused
    await prisma.passwordResetToken.delete({ where: { email } });
};

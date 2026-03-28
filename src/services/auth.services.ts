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

    if (!user) {
        throw new AppError("User not found", 404);
    }

    const isPasswordValid = await bcrypt.compare(password, user.hashedPassword);

    if (!isPasswordValid) {
        throw new AppError("Invalid password", 401);
    }

    return user;
};

export const createJwtTokenService = async (
    user: UserDto,
    rememberMe?: boolean,
) => {
    return JwtUtil.generateToken({ ...user, rememberMe });
};

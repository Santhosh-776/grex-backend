import bcrypt from "bcrypt";
import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/AppError.js";
import { JwtUtil } from "../utils/jwt.utils.js";
export const createUserService = async (name, email, password, profileImage) => {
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
export const loginUserService = async (email, password) => {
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
export const createJwtTokenService = async (user, rememberMe) => {
    return JwtUtil.generateToken({ ...user, rememberMe });
};
//# sourceMappingURL=auth.services.js.map
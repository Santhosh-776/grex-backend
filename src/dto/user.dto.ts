import type { User } from "../generated/prisma/client.js";

export interface UserDto {
    id: string;
    name: string;
    email: string;
    profileImage?: string | undefined;
    createdAt: Date;
    role?: string;
}

export const toUserDto = (user: User): UserDto => {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage ?? undefined,
        createdAt: user.createdAt,
    };
};

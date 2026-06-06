import type { User } from "../generated/prisma/client.js";
export interface UserDto {
    id: string;
    name: string;
    email: string;
    profileImage?: string | undefined;
    createdAt: Date;
    role?: string;
}
export declare const toUserDto: (user: User) => UserDto;
//# sourceMappingURL=user.dto.d.ts.map
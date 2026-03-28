import type { UserDto } from "../dto/user.dto.js";
export declare const createUserService: (name: string, email: string, password: string, profileImage?: string) => Promise<{
    name: string;
    id: string;
    email: string;
    profileImage: string | null;
    createdAt: Date;
    updatedAt: Date;
    hashedPassword: string;
}>;
export declare const loginUserService: (email: string, password: string) => Promise<{
    name: string;
    id: string;
    email: string;
    profileImage: string | null;
    createdAt: Date;
    updatedAt: Date;
    hashedPassword: string;
}>;
export declare const createJwtTokenService: (user: UserDto, rememberMe?: boolean) => Promise<string>;
//# sourceMappingURL=auth.services.d.ts.map
import type { UserDto } from "../dto/user.dto.js";
export declare const createUserService: (name: string, email: string, password: string, profileImage?: string) => Promise<{
    name: string;
    id: string;
    email: string;
    profileImage: string | null;
    createdAt: Date;
    updatedAt: Date;
    hashedPassword: string | null;
}>;
export declare const loginUserService: (email: string, password: string) => Promise<{
    name: string;
    id: string;
    email: string;
    profileImage: string | null;
    createdAt: Date;
    updatedAt: Date;
    hashedPassword: string | null;
}>;
export declare const createJwtTokenService: (user: UserDto, rememberMe?: boolean) => Promise<{
    accessToken: string;
    refreshToken: string;
    expiresAt: Date;
}>;
export declare const refreshAccessTokenService: (refreshToken: string) => Promise<{
    accessToken: string;
    userDto: UserDto;
}>;
export declare const generateResetCodeService: (email: string) => Promise<string | null>;
export declare const verifyResetCodeService: (email: string, code: string) => Promise<boolean>;
export declare const resetPasswordService: (email: string, newPassword: string) => Promise<void>;
//# sourceMappingURL=auth.services.d.ts.map
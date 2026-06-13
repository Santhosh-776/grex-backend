import { JwtPayload } from "jsonwebtoken";
import type { User as PrismaUser } from "../generated/prisma/client.js";
import type { UserDto } from "../dto/user.dto.js";

declare global {
    namespace Express {
        interface User extends PrismaUser { }
        interface Request {
            authUser?: UserDto;
        }
    }
}

export { };

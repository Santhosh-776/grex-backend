import jwt from "jsonwebtoken";
import { config } from "../config/env.config.js";
import { AppError } from "./AppError.js";
export class JwtUtil {
    static secret = config.jwt.secret;
    static generateToken(payload) {
        if (payload.rememberMe) {
            return jwt.sign(payload, this.secret, { expiresIn: "7d" });
        }
        return jwt.sign(payload, this.secret, { expiresIn: "1h" });
    }
    static verifyToken(token) {
        try {
            return jwt.verify(token, this.secret);
        }
        catch (error) {
            if (error instanceof jwt.TokenExpiredError) {
                throw new AppError("Token has expired", 401);
            }
            if (error instanceof jwt.JsonWebTokenError) {
                throw new AppError("Invalid token", 401);
            }
            throw new AppError("Token verification failed", 401);
        }
    }
    static decodeToken(token) {
        const decoded = jwt.decode(token);
        return decoded;
    }
}
//# sourceMappingURL=jwt.utils.js.map
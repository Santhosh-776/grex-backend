import jwt from "jsonwebtoken";
import crypto from "crypto";
import { config } from "../config/env.config.js";
import { AppError } from "./AppError.js";
export class JwtUtil {
    static secret = config.jwt.secret;
    static generateToken(payload) {
        // Access token is always short-lived (15 minutes) for security
        return jwt.sign(payload, this.secret, { expiresIn: "15m" });
    }
    static generateRefreshToken() {
        // Generate a secure, opaque random string (e.g. 40 bytes hex)
        return crypto.randomBytes(40).toString("hex");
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
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";
import { JwtUtil } from "../utils/jwt.utils.js";
export const autheticate = asyncHandler(async (req, res, next) => {
    const token = req.cookies["auth-token"] || req.headers.authorization?.split(" ")[1];
    if (!token) {
        throw new AppError("Unauthorized(Token not found)", 401);
    }
    const decodedToken = JwtUtil.verifyToken(token);
    req.authUser = decodedToken;
    next();
});
//# sourceMappingURL=auth.middleware.js.map
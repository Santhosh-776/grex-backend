import { Router } from "express";

import {
    createUser,
    getUserDetails,
    loginUser,
    logoutUser,
    oauthCallback,
    forgotPassword,
    verifyResetCode,
    resetPassword,
    refreshToken,
} from "../../controllers/auth.controllers.js";
import { validateRequest } from "../../middlewares/validation.middleware.js";
import { loginSchema, signupSchema } from "../../validators/auth.validators.js";
import { authRateLimit } from "../../middlewares/rateLimit.middleware.js";
import { autheticate } from "../../middlewares/auth.middleware.js";
import passport from "../../config/passport.js";

const authRouter = Router();

authRouter.post("/signup", authRateLimit, validateRequest(signupSchema), createUser);

authRouter.post("/login", authRateLimit, validateRequest(loginSchema), loginUser);

authRouter.post("/forgot-password", authRateLimit, forgotPassword);
authRouter.post("/verify-reset-code", authRateLimit, verifyResetCode);
authRouter.post("/reset-password", authRateLimit, resetPassword);

authRouter.get("/me", autheticate, getUserDetails);

authRouter.post("/logout", logoutUser);
authRouter.post("/refresh", refreshToken);

// OAuth Routes
authRouter.get(
    "/google",
    passport.authenticate("google", { scope: ["profile", "email"], session: false })
);

authRouter.get(
    "/google/callback",
    passport.authenticate("google", { session: false, failureRedirect: "http://localhost:3000/login?error=oauth_failed" }),
    oauthCallback
);

authRouter.get(
    "/github",
    passport.authenticate("github", { scope: ["user:email"], session: false })
);

authRouter.get(
    "/github/callback",
    passport.authenticate("github", { session: false, failureRedirect: "http://localhost:3000/login?error=oauth_failed" }),
    oauthCallback
);

export default authRouter;

import { Router } from "express";
import authRouter from "./auth.routes.js";
import teamRouter from "./team.routes.js";
const v1Router = Router();
v1Router.use("/auth", authRouter);
v1Router.use("/teams", teamRouter);
export default v1Router;
//# sourceMappingURL=index.js.map
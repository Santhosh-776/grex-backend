import { Router } from "express";
import authRouter from "./auth.routes.js";
import teamRouter from "./team.routes.js";
import notificationRouter from "./notification.routes.js";
import dashboardRouter from "./dashboard.routes.js";
const v1Router = Router();
v1Router.use("/auth", authRouter);
v1Router.use("/teams", teamRouter);
v1Router.use("/notifications", notificationRouter);
v1Router.use("/dashboard", dashboardRouter);
export default v1Router;
//# sourceMappingURL=index.js.map
import { Router } from "express";
import { getDashboardOverview } from "../../controllers/dashboard.controllers.js";
import { autheticate } from "../../middlewares/auth.middleware.js";
const dashboardRouter = Router();
dashboardRouter.use(autheticate);
dashboardRouter.get("/overview", getDashboardOverview);
export default dashboardRouter;
//# sourceMappingURL=dashboard.routes.js.map
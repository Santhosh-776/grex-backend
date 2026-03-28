import { Router } from "express";
import { getTeams, createTeam, deleteTeam, generateInviteLink, acceptInviteLink, removeMember, updateMemberRole, } from "../../controllers/team.controllers.js";
import { autheticate } from "../../middlewares/auth.middleware.js";
import { validateRequest } from "../../middlewares/validation.middleware.js";
import { createTeamSchema, updateRoleSchema, acceptInviteSchema } from "../../validators/team.validator.js";
const teamRouter = Router();
// All team routes require authentication
teamRouter.use(autheticate);
// Team CRUD
teamRouter.get("/", getTeams);
teamRouter.post("/", validateRequest(createTeamSchema), createTeam);
teamRouter.delete("/:teamId", deleteTeam);
// Invite
teamRouter.post("/:teamId/invite", generateInviteLink);
teamRouter.post("/invite/accept", validateRequest(acceptInviteSchema), acceptInviteLink);
// Members
teamRouter.delete("/:teamId/members/:memberId", removeMember);
teamRouter.patch("/:teamId/members/:memberId/role", validateRequest(updateRoleSchema), updateMemberRole);
export default teamRouter;
//# sourceMappingURL=team.routes.js.map
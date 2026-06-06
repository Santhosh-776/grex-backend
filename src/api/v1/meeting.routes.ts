/**
 * Meeting Routes
 *
 * REST API endpoints for meeting operations.
 */

import { Router } from "express";
import {
    createMeeting,
    getMeetings,
    getMeeting,
    updateMeeting,
    deleteMeeting,
} from "../../controllers/meeting.controllers.js";
import { autheticate } from "../../middlewares/auth.middleware.js";
import { validateRequest } from "../../middlewares/validation.middleware.js";
import {
    createMeetingSchema,
    updateMeetingSchema,
} from "../../validators/meeting.validator.js";

const meetingRouter = Router();

// All meeting routes require authentication
meetingRouter.use(autheticate);

// Team meetings
meetingRouter.post(
    "/:teamId/meetings",
    validateRequest(createMeetingSchema),
    createMeeting,
);
meetingRouter.get("/:teamId/meetings", getMeetings);

// Individual meeting
meetingRouter.get("/meeting/:meetingId", getMeeting);
meetingRouter.put(
    "/meeting/:meetingId",
    validateRequest(updateMeetingSchema),
    updateMeeting,
);
meetingRouter.delete("/meeting/:meetingId", deleteMeeting);

export default meetingRouter;

/**
 * Meeting Services
 *
 * Business logic for meeting operations.
 * All functions throw AppError on validation failures.
 */
import type { CreateMeetingInput, UpdateMeetingInput, GetMeetingsQuery } from "../validators/meeting.validator.js";
/**
 * Create Meeting
 *
 * @param input - Meeting creation data
 * @param userId - User creating the meeting
 * @returns Created meeting
 * @throws AppError if validation fails
 */
export declare function createMeetingService(input: CreateMeetingInput, userId: string): Promise<{
    id: string;
    userId: string;
    title: string;
    description: string | null;
    teamId: string;
    scheduledAt: Date;
    status: import("../generated/prisma/enums.js").Status;
}>;
/**
 * Get Team Meetings
 *
 * @param teamId - Team ID
 * @param userId - User requesting (for permission check)
 * @param query - Pagination and filtering options
 * @returns Paginated meetings list
 */
export declare function getMeetingsService(teamId: string, userId: string, query: GetMeetingsQuery): Promise<{
    data: ({
        createdBy: {
            name: string;
            id: string;
            email: string;
            profileImage: string | null;
        };
    } & {
        id: string;
        userId: string;
        title: string;
        description: string | null;
        teamId: string;
        scheduledAt: Date;
        status: import("../generated/prisma/enums.js").Status;
    })[];
    pagination: {
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
}>;
/**
 * Get Meeting by ID
 *
 * @param meetingId - Meeting ID
 * @param userId - User requesting (for permission check)
 * @returns Meeting details
 */
export declare function getMeetingService(meetingId: string, userId: string): Promise<{
    team: {
        name: string;
        id: string;
        createdAt: Date;
        userId: string;
        description: string | null;
    };
    createdBy: {
        name: string;
        id: string;
        email: string;
        profileImage: string | null;
    };
} & {
    id: string;
    userId: string;
    title: string;
    description: string | null;
    teamId: string;
    scheduledAt: Date;
    status: import("../generated/prisma/enums.js").Status;
}>;
/**
 * Update Meeting
 *
 * @param meetingId - Meeting ID to update
 * @param userId - User updating (must be creator)
 * @param input - Update data
 * @returns Updated meeting
 */
export declare function updateMeetingService(meetingId: string, userId: string, input: UpdateMeetingInput): Promise<{
    id: string;
    userId: string;
    title: string;
    description: string | null;
    teamId: string;
    scheduledAt: Date;
    status: import("../generated/prisma/enums.js").Status;
}>;
/**
 * Delete Meeting
 *
 * @param meetingId - Meeting ID to delete
 * @param userId - User deleting (must be creator or admin)
 * @returns Success response
 */
export declare function deleteMeetingService(meetingId: string, userId: string): Promise<{
    success: boolean;
}>;
//# sourceMappingURL=meetingServices.d.ts.map
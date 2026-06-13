import { prisma } from "../utils/prisma.js";
export const getDashboardOverviewService = async (userId) => {
    // 1. Active Teams Count
    const activeTeamsCount = await prisma.teamMember.count({
        where: { userId },
    });
    // 2. Recent Teams (for avatars in the card)
    const recentTeamMembers = await prisma.teamMember.findMany({
        where: { userId },
        include: {
            team: true,
        },
        orderBy: {
            joinedAt: "desc",
        },
        take: 5,
    });
    const recentTeams = recentTeamMembers.map((tm) => ({
        id: tm.team.id,
        name: tm.team.name,
    }));
    // 3. Tasks Due Today / Upcoming Tasks
    // Get tasks assigned to the user that are NOT completed, ordered by due date (closest first)
    const today = new Date();
    // Start of today
    today.setHours(0, 0, 0, 0);
    // End of next 7 days for "upcoming" tasks
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);
    const upcomingTasks = (await prisma.task.findMany({
        where: {
            userId,
            status: { not: "DONE" },
            dueDate: {
                lte: nextWeek,
            },
        },
        include: {
            team: {
                select: {
                    name: true,
                },
            },
        },
        orderBy: {
            dueDate: "asc",
        },
        take: 5,
    }));
    const tasks = upcomingTasks.map((task) => ({
        id: task.id,
        title: task.title,
        teamName: task.team.name,
        priority: task.priority,
        dueDate: task.dueDate,
    }));
    return {
        activeTeamsCount,
        recentTeams,
        tasksDueToday: tasks,
    };
};
//# sourceMappingURL=dashboard.services.js.map
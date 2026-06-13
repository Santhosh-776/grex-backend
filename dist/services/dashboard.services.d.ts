export declare const getDashboardOverviewService: (userId: string) => Promise<{
    activeTeamsCount: number;
    recentTeams: {
        id: string;
        name: string;
    }[];
    tasksDueToday: {
        id: any;
        title: any;
        teamName: any;
        priority: any;
        dueDate: any;
    }[];
}>;
//# sourceMappingURL=dashboard.services.d.ts.map
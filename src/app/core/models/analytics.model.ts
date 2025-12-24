export interface IAnalyticsSummary {
    totalEvents: number;
    upcomingEvents: number;
    totalRegistrations: number;
    totalUniqueParticipants: number;
    averageCapacityUtilization: number;
    cancellationRate: number;
    topEventsByRegistrations: any[];
    registrationsByEventType: any[];
    recentActivity: any[];
}

export interface IEventAnalyticsDetails {
    eventId: number;
    eventTitle: string;
    totalRegistrations: number;
    capacityUtilization: number;
    registrationTimeline: { date: string; cumulativeRegistrations: number }[];
    demographicBreakdown: {
        byRole: Record<string, number>;
        byDepartment: Record<string, number>;
    };
}

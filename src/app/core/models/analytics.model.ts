export interface IRegistrationTimeline {
    date: string;
    cumulativeRegistrations: number;
}

export interface IRegistrationByEventType {
    eventType: string;
    count: number;
}

export interface ITopEvent {
    eventId: number;
    eventTitle: string;
    eventType: string;
    registrationCount: number;
    capacityUtilization: number;
}

export interface IRecentActivity {
    timestamp: string;
    activityType: 'Registration' | 'EventCreated' | 'Cancellation';
    eventTitle: string;
    userName: string;
}

export interface IDepartmentAnalytics {
    name: string;
    totalEmployees: number;
    activeParticipants: number;
    participationRate: number;
    totalRegistrations: number;
    avgEvents: number;
    trend: number;
}

export interface IAnalyticsSummary {
    totalEvents: number;
    upcomingEvents: number;
    totalRegistrations: number;
    totalUniqueParticipants: number;
    averageCapacityUtilization: number;
    totalCancellations: number;
    cancellationRate: number;
    topEventsByRegistrations: ITopEvent[];
    registrationsByEventType: IRegistrationByEventType[];
    recentActivity: IRecentActivity[];
    registrationTimeline: IRegistrationTimeline[];
    topDepartments: IDepartmentAnalytics[];
}

export interface IEventAnalyticsDetails {
    eventId: number;
    eventTitle: string;
    totalRegistrations: number;
    confirmedCount: number;
    waitlistedCount: number;
    cancelledCount: number;
    capacityUtilization: number;
    noShowRate: number;
    registrationTimeline: IRegistrationTimeline[];
    demographicBreakdown: {
        byRole: Record<string, number>;
        byDepartment: Record<string, number>;
    };
}

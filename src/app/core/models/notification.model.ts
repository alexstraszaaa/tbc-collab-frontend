export interface INotification {
    id: number;
    title: string;
    message: string;
    createdAt: string;
    eventId: number;
    eventTitle: string;
    isRead: boolean;
    type: string;
}

export interface INotificationResponse {
    notifications: INotification[];
    pageNumber: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
}

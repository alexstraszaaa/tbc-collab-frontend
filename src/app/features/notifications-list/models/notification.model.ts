export interface INotification {
    id: string;
    type: 'registration' | 'reminder' | 'update';
    title: string;
    message: string;
    timestamp: string;
    eventDate: string;
    eventTime: string;
    location: string;
    isRead: boolean;
}

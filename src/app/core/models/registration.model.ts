export interface IRegistration {
    id: number;
    eventId: number;
    userId: number;
    userName: string;
    userEmail: string;
    eventTitle?: string;
    statusName: string;
    statusId?: number;
    position: number;
    registeredAt: string;
    cancelledAt?: string | null;
}

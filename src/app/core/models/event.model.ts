export interface IEvent {
    eventId: number;
    id?: number;
    title: string;
    description: string;
    eventTypeName: string;
    startDateTime: string;
    endDateTime: string;
    location: ILocation;
    capacitySettings: ICapacitySettings;
    maxCapacity: number;
    minCapacity: number;
    imageUrl: string;
    confirmedCount: number;
    waitlistedCount: number;
    isFull: boolean;
    tags: string[];
    createdBy: string;
    category?:number;
    categoryName: string;
    activities: IActivity[];
    speakers: ISpeaker[];
    myRegistrationStatus?: string;
    categoryId: string;
    myRegistrationId?: number;
}

export interface IEventQueryParams {
    eventTypeId?: number;
    location?: string;
    startDate?: string;
    endDate?: string;
    searchKeyword?: string;
    pageNumber?: number;
    pageSize?: number;
}

export interface ILocation {
    id: number;
    type: number;
    venueName: string;
    address: string;
    city: string;
    room: string;
    floor: string;
}

export interface ICapacitySettings {
    id: number;
    eventId: number;
    maxCapacity: number;
    minCapacity: number;
    isWaitlistEnabled: boolean;
    waitlistCapacity: number;
    isAutoApproveEnabled: boolean;
}

export interface IActivity {
    id: number;
    eventId: number;
    title: string;
    description: string;
    startTime: string;
    durationMinutes: number;
    location: string;
}

export interface ISpeaker {
    id: number;
    eventId: number;
    name: string;
    role: string;
    imageUrl: string;
}

export interface IPaginatedResponse<T> {
    events: T[];
    pageNumber: number;
    pageSize: number;
    totalItems: number;
}

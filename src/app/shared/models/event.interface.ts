// export interface IEvent {
//     id: string;
//     title: string;
//     category: string;
//     thumbnail: string;
//     fullImage?: string;

//     date: Date | string;
//     startTime: string;
//     endTime: string;
//     registrationDeadline?: Date | string;
//     isRecurring: boolean;

//     description: string;
//     agenda?: IAgendaItem[];

//     location: {
//         type: 'In-Person' | 'Virtual' | 'Hybrid';
//         venueName: string;
//         address?: string;
//         city?: string;
//         room?: string;
//         floor?: string;
//         notes?: string;
//     };

//     capacity: {
//         max: number;
//         min?: number;
//         registered: number;
//         spotsLeft: number;
//         isWaitlistEnabled: boolean;
//     };

//     speakers: ISpeaker[];
//     isUserRegistered: boolean;
//     attendeeAvatars: string[];
// }

// export interface ISpeaker {
//     name: string;
//     role: string;
//     bio: string;
//     avatar?: string;
// }

// export interface IAgendaItem {
//     time: string;
//     durationMinutes: number;
//     title: string;
//     subtitle?: string;
//     location?: string;
// }

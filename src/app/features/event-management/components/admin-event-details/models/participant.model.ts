export interface IParticipant {
    id: string;
    name: string;
    email: string;
    department: string;
    registrationDate: Date;
    status: 'Confirmed' | 'Waitlisted' | 'Cancelled';
}

export const MOCK_PARTICIPANTS: IParticipant[] = [
    {
        id: '1',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@company.com',
        department: 'Marketing',
        registrationDate: new Date('2025-01-10'),
        status: 'Confirmed',
    },
    {
        id: '2',
        name: 'David Martinez',
        email: 'david.martinez@company.com',
        department: 'Engineering',
        registrationDate: new Date('2025-01-10'),
        status: 'Confirmed',
    },
    {
        id: '3',
        name: 'Emily Chen',
        email: 'emily.chen@company.com',
        department: 'Product',
        registrationDate: new Date('2025-01-11'),
        status: 'Confirmed',
    },
];

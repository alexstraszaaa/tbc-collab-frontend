export interface IWaitlistParticipant {
    id: string;
    position: number;
    name: string;
    email: string;
    department: string;
    waitlistedSince: Date;
    priority: 'High' | 'Medium' | 'Normal';
}

export const MOCK_WAITLIST: IWaitlistParticipant[] = [
    {
        id: 'w1',
        position: 1,
        name: 'Amanda White',
        email: 'amanda.white@company.com',
        department: 'Product',
        waitlistedSince: new Date('2025-01-14'),
        priority: 'High',
    },
    {
        id: 'w2',
        position: 2,
        name: 'Thomas Moore',
        email: 'thomas.moore@company.com',
        department: 'Sales',
        waitlistedSince: new Date('2025-01-14'),
        priority: 'Medium',
    },
    {
        id: 'w3',
        position: 3,
        name: 'Patricia Clark',
        email: 'patricia.clark@company.com',
        department: 'Design',
        waitlistedSince: new Date('2025-01-15'),
        priority: 'Medium',
    },
];

import { Component, signal } from '@angular/core';
import { UpcomingEventItem } from './upcoming-event-item/upcoming-event-item';
import { IEvent } from '../../../../shared/models/event.interface';

export const MOCK_EVENTS: IEvent[] = [
    {
        id: 'e1',
        title: 'Annual Team Building Summit',
        category: 'Team Building',
        thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400',
        date: '2024-01-18',
        startTime: '09:00 AM',
        endTime: '05:00 PM',
        description:
            'Join us for a full day of engaging activities, workshops, and networking opportunities designed to strengthen team bonds and boost collaboration.',
        isRecurring: true,
        location: {
            type: 'In-Person',
            venueName: 'Grand Conference Hall',
            city: 'New York',
        },
        capacity: {
            max: 200,
            registered: 142,
            spotsLeft: 8,
            isWaitlistEnabled: true,
        },
        speakers: [{ name: 'Sarah Johnson', role: 'Facilitator' }],
        isUserRegistered: true,
        attendeeAvatars: [
            'https://i.pravatar.cc/150?u=1',
            'https://i.pravatar.cc/150?u=2',
            'https://i.pravatar.cc/150?u=3',
            'https://i.pravatar.cc/150?u=4',
        ],
    },
    {
        id: 'e2',
        title: 'Q1 Product Strategy Sync',
        category: 'Workshop',
        thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
        date: '2024-02-05',
        startTime: '10:30 AM',
        endTime: '12:00 PM',
        isRecurring: false,
        description:
            'A deep dive into the product roadmap for the upcoming quarter. We will discuss feature priorities and market alignment.',
        location: {
            type: 'Virtual',
            venueName: 'Microsoft Teams',
            notes: 'Link will be sent via email',
        },
        capacity: {
            max: 50,
            registered: 45,
            spotsLeft: 5,
            isWaitlistEnabled: false,
        },
        speakers: [{ name: 'Marcus Chen', role: 'Head of Product' }],
        isUserRegistered: false,
        attendeeAvatars: [
            'https://i.pravatar.cc/150?u=5',
            'https://i.pravatar.cc/150?u=6',
            'https://i.pravatar.cc/150?u=7',
        ],
    },
    {
        id: 'e3',
        title: 'AI in Enterprise Conference',
        category: 'Conference',
        thumbnail: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400',
        date: '2024-03-12',
        startTime: '08:00 AM',
        endTime: '06:00 PM',
        isRecurring: true,
        description:
            'Exploring the practical applications of Large Language Models and Generative AI in modern business workflows and security.',
        location: {
            type: 'Hybrid',
            venueName: 'Silicon Valley Tech Hub',
            city: 'Palo Alto',
        },
        capacity: {
            max: 500,
            registered: 310,
            spotsLeft: 190,
            isWaitlistEnabled: true,
        },
        speakers: [
            { name: 'Dr. Elena Rossi', role: 'AI Researcher' },
            { name: 'James Wilson', role: 'CTO' },
        ],
        isUserRegistered: false,
        attendeeAvatars: [
            'https://i.pravatar.cc/150?u=8',
            'https://i.pravatar.cc/150?u=9',
            'https://i.pravatar.cc/150?u=10',
            'https://i.pravatar.cc/150?u=11',
        ],
    },
    {
        id: 'e4',
        title: 'Monthly Networking Mixer',
        category: 'Networking',
        thumbnail: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400',
        date: '2024-01-25',
        startTime: '06:00 PM',
        endTime: '08:30 PM',
        isRecurring: false,
        description:
            'Unwind and connect with professionals across all departments. Drinks and light snacks will be provided.',
        location: {
            type: 'In-Person',
            venueName: 'The Sky Lounge',
            floor: '42nd Floor',
        },
        capacity: {
            max: 100,
            registered: 92,
            spotsLeft: 8,
            isWaitlistEnabled: true,
        },
        speakers: [],
        isUserRegistered: true,
        attendeeAvatars: ['https://i.pravatar.cc/150?u=12', 'https://i.pravatar.cc/150?u=13'],
    },
    {
        id: 'e5',
        title: 'Cybersecurity Awareness Training',
        category: 'Workshop',
        thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400',
        date: '2024-02-15',
        startTime: '02:00 PM',
        endTime: '03:30 PM',
        description:
            'Mandatory training session covering phishing prevention, password security, and safe browsing habits.',
        isRecurring: true,
        location: {
            type: 'Virtual',
            venueName: 'Zoom Video',
        },
        capacity: {
            max: 1000,
            registered: 850,
            spotsLeft: 150,
            isWaitlistEnabled: false,
        },
        speakers: [{ name: 'Officer David Vane', role: 'SecOps Lead' }],
        isUserRegistered: true,
        attendeeAvatars: [
            'https://i.pravatar.cc/150?u=14',
            'https://i.pravatar.cc/150?u=15',
            'https://i.pravatar.cc/150?u=16',
        ],
    },
];

@Component({
    selector: 'app-upcoming-events',
    imports: [UpcomingEventItem],
    templateUrl: './upcoming-events.html',
    styleUrl: './upcoming-events.scss',
})
export class UpcomingEvents {
    public events = signal<IEvent[]>(MOCK_EVENTS);
}

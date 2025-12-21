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
            spotsLeft: 58,
            isWaitlistEnabled: true,
        },
        speakers: [{ name: 'Sarah Johnson', role: 'Facilitator', bio: 'this is my bio' }],
        isUserRegistered: true,
        attendeeAvatars: ['https://i.pravatar.cc/150?u=1', 'https://i.pravatar.cc/150?u=2'],
        agenda: [
            {
                time: '09:00 AM',
                durationMinutes: 30,
                title: 'Check-in & Breakfast',
                subtitle: 'Welcome coffee and registration',
                location: 'Reception Hall',
            },
            {
                time: '09:30 AM',
                durationMinutes: 90,
                title: 'Opening Keynote',
                subtitle: 'Building High-Performance Teams',
                location: 'Main Stage',
            },
            {
                time: '11:00 AM',
                durationMinutes: 60,
                title: 'Icebreaker Games',
                subtitle: 'Group activities and trivia',
                location: 'Garden Courtyard',
            },
            {
                time: '12:00 PM',
                durationMinutes: 60,
                title: 'Networking Lunch',
                subtitle: 'Catered buffet lunch',
                location: 'Dining Hall',
            },
            {
                time: '01:30 PM',
                durationMinutes: 120,
                title: 'Collaborative Workshop',
                subtitle: 'Solving real-world blockers',
                location: 'Breakout Room A',
            },
            {
                time: '03:30 PM',
                durationMinutes: 90,
                title: 'Awards Ceremony',
                subtitle: 'Recognizing outstanding contributions',
                location: 'Main Stage',
            },
        ],
    },
    {
        id: 'e2',
        title: 'Q1 Product Strategy Sync',
        category: 'Workshop',
        thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
        date: '2024-02-05',
        startTime: '10:30 AM',
        endTime: '12:30 PM',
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
        speakers: [{ name: 'Marcus Chen', role: 'Head of Product', bio: 'this is my bio' }],
        isUserRegistered: false,
        attendeeAvatars: ['https://i.pravatar.cc/150?u=5', 'https://i.pravatar.cc/150?u=6'],
        agenda: [
            {
                time: '10:30 AM',
                durationMinutes: 15,
                title: 'Roadmap Overview',
                subtitle: 'Q1 Vision Statement',
                location: 'Online',
            },
            {
                time: '10:45 AM',
                durationMinutes: 45,
                title: 'Feature Prioritization',
                subtitle: 'Backlog grooming and voting',
                location: 'Online',
            },
            {
                time: '11:30 AM',
                durationMinutes: 30,
                title: 'Market Analysis',
                subtitle: 'Competitor landscape review',
                location: 'Online',
            },
            {
                time: '12:00 PM',
                durationMinutes: 30,
                title: 'Q&A Session',
                subtitle: 'Open floor for engineers and designers',
                location: 'Online',
            },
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
            { name: 'Dr. Elena Rossi', role: 'AI Researcher', bio: 'this is my bio' },
            { name: 'James Wilson', role: 'CTO', bio: 'this is my bio' },
        ],
        isUserRegistered: false,
        attendeeAvatars: ['https://i.pravatar.cc/150?u=8', 'https://i.pravatar.cc/150?u=9'],
        agenda: [
            {
                time: '08:00 AM',
                durationMinutes: 60,
                title: 'Early Bird Networking',
                subtitle: 'Coffee and light bites',
                location: 'Lounge',
            },
            {
                time: '09:00 AM',
                durationMinutes: 60,
                title: 'Future of LLMs',
                subtitle: 'Opening talk by Dr. Elena Rossi',
                location: 'Auditorium',
            },
            {
                time: '10:30 AM',
                durationMinutes: 90,
                title: 'AI Governance Panel',
                subtitle: 'Ethics and security discussion',
                location: 'Auditorium',
            },
            {
                time: '01:00 PM',
                durationMinutes: 120,
                title: 'Hands-on AI Lab',
                subtitle: 'Building your first agent',
                location: 'Tech Lab 1',
            },
            {
                time: '04:00 PM',
                durationMinutes: 60,
                title: 'Scaling GenAI',
                subtitle: 'Closing talk by James Wilson',
                location: 'Auditorium',
            },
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
        attendeeAvatars: ['https://i.pravatar.cc/150?u=12'],
        agenda: [
            {
                time: '06:00 PM',
                durationMinutes: 30,
                title: 'Welcome Drinks',
                subtitle: 'Arrival and greeting',
                location: 'Bar Area',
            },
            {
                time: '06:30 PM',
                durationMinutes: 90,
                title: 'Open Networking',
                subtitle: 'Free-form conversations',
                location: 'Lounge',
            },
            {
                time: '08:00 PM',
                durationMinutes: 30,
                title: 'Closing Toasts',
                subtitle: 'Raffle and announcements',
                location: 'Main Deck',
            },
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

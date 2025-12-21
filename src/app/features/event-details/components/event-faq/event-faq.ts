import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { FAQItem } from './models/faqt-item.interface';

@Component({
    selector: 'app-event-faq',
    standalone: true,
    imports: [CommonModule, AccordionModule],
    templateUrl: './event-faq.html',
    styleUrl: './event-faq.scss',
})
export class EventFaq {
    public faqs: FAQItem[] = [
        {
            question: 'Can I cancel my registration if something comes up?',
            answer: 'Yes, you can cancel your registration up to 48 hours before the event. This allows others on the waitlist to attend. Cancellations made within 48 hours may affect your future registration priority.',
        },
        {
            question: 'What if I have dietary restrictions?',
            answer: "We accommodate all dietary preferences and restrictions. You'll receive a follow-up email after registration to specify your dietary needs. We provide vegetarian, vegan, gluten-free, and allergen-free options.",
        },
        {
            question: 'Is there a dress code for the event?',
            answer: "Business casual attire is recommended, but comfort is key. We'll be participating in physical activities during the team challenges, so wear comfortable shoes and clothing you can move in.",
        },
        {
            question: 'Will there be opportunities for remote employees to participate?',
            answer: "While this is an in-person event, we'll be live-streaming the keynote and panel discussion. Remote employees can watch these sessions and will receive all digital materials. We're planning a virtual team building event for Q2 2025.",
        },
        {
            question: 'How do I choose which workshop track to attend?',
            answer: "You'll receive a workshop selection form via email one week before the event. Workshop capacity is limited, so selections are first-come, first-served. All workshop materials will be shared after the event.",
        },
    ];
}

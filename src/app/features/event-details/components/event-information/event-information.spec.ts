import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventInformation } from './event-information';

describe('EventDetails', () => {
    let component: EventInformation;
    let fixture: ComponentFixture<EventInformation>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [EventInformation],
        }).compileComponents();

        fixture = TestBed.createComponent(EventInformation);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});

import { Component, inject, signal, computed, OnInit, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePicker } from 'primeng/datepicker';
import { InputNumber } from 'primeng/inputnumber';
import { Checkbox } from 'primeng/checkbox';
import { SelectButton } from 'primeng/selectbutton';
import { Tag } from 'primeng/tag';
import { FileUpload } from 'primeng/fileupload';
import { Fluid } from 'primeng/fluid';
import { ButtonModule } from 'primeng/button';
import { Event } from '../../../../core/services/event';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';

@Component({
    selector: 'app-admin-event-editor',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterModule,
        InputText,
        Select,
        DatePicker,
        InputNumber,
        Checkbox,
        SelectButton,
        Tag,
        FileUpload,
        Fluid,
        ButtonModule,
    ],
    templateUrl: './admin-event-editor.html',
    styleUrls: ['./admin-event-editor.scss'],
})
export class AdminEventEditor implements OnInit {
    private fb = inject(FormBuilder);
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private eventService = inject(Event);
    private destroyRef = inject(DestroyRef);

    public isEditMode = signal(false);
    public eventId = signal<number | null>(null);
    public imagePreview = signal<string | null>(null);
    public isLoading = this.eventService.loading;

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode.set(true);
            this.eventId.set(Number(id));
            this.loadEventData(Number(id));
        }
    }

    private setActivities(activities: any[]) {
        const activityFormGroups = activities.map((act) => this.fb.group(act));
        const activityFormArray = this.fb.array(activityFormGroups);
        this.eventForm.setControl('activities', activityFormArray);
    }

    private setSpeakers(sps: any[]) {
        this.speakers.clear();
        sps.forEach((s) =>
            this.speakers.push(
                this.fb.group({
                    name: [s.name, Validators.required],
                    role: [s.role, Validators.required],
                    imageUrl: [s.imageUrl],
                })
            )
        );
    }

    public eventForm: FormGroup = this.fb.group({
        title: ['', [Validators.required]],
        category: [null, [Validators.required]],
        description: [''],
        startDate: [null, [Validators.required]],
        startTime: [null, [Validators.required]],
        endDate: [null, [Validators.required]],
        endTime: [null, [Validators.required]],
        registrationDeadlineDate: [null],
        registrationDeadlineTime: [null],
        locationType: ['In-Person'],
        venueName: [''],
        address: [''],
        city: [''],
        roomNumber: [''],
        locationNotes: [''],
        notifRegister: [false],
        notif24h: [false],
        notif1h: [false],
        notifWaitlist: [false],
        notifUpdates: [false],
        floor: [''],
        maxCapacity: [null, [Validators.required, Validators.min(1)]],
        minParticipants: [null],
        enableWaitlist: [false],
        maxWaitlistSize: [null],
        autoApprove: [true],
        activities: this.fb.array([]),
        speakers: this.fb.array([]),
    });

    private loadEventData(id: number): void {
        this.eventService
            .getEventById(id)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((event) => {
                    this.setActivities(event.activities || []);
                    this.setSpeakers(event.speakers || []);

                    this.eventForm.patchValue({
                        title: event.title,
                        description: event.description,
                        category: event.category,
                        locationType: event.location?.type === 0 ? 'In-Person' : 'Virtual',
                        venueName: event.location?.venueName,
                        address: event.location?.address,
                        city: event.location?.city,
                        roomNumber: event.location?.room,
                        floor: event.location?.floor,
                        maxCapacity: event.capacitySettings?.maxCapacity,
                        minParticipants: event.capacitySettings?.minCapacity,
                        enableWaitlist: event.capacitySettings?.isWaitlistEnabled,
                        maxWaitlistSize: event.capacitySettings?.waitlistCapacity,
                        autoApprove: event.capacitySettings?.isAutoApproveEnabled,
                        startDate: new Date(event.startDateTime),
                        startTime: new Date(event.startDateTime),
                        endDate: new Date(event.endDateTime),
                        endTime: new Date(event.endDateTime),
                    });
                    this.imagePreview.set(event.imageUrl);
                })
            )
            .subscribe();
    }

    public categories = signal([
        { label: 'Workshop', value: 'Workshop' },
        { label: 'Team Building', value: 'Team Building' },
        { label: 'Social', value: 'Social' },
        { label: 'Sports', value: 'Sports' },
    ]);

    public locationTypes = signal([
        { label: 'In-Person', value: 'In-Person' },
        { label: 'Virtual', value: 'Virtual' },
        { label: 'Hybrid', value: 'Hybrid' },
    ]);

    get activities() {
        return this.eventForm.get('activities') as FormArray;
    }

    get speakers() {
        return this.eventForm.get('speakers') as FormArray;
    }

    public addActivity() {
        this.activities.push(
            this.fb.group({
                title: ['', Validators.required],
                startTime: [null, Validators.required],
                durationMinutes: [30, Validators.min(1)],
                description: [''],
            })
        );
    }

    public removeActivity(index: number): void {
        this.activities.removeAt(index);
    }

    public isWaitlistEnabled = computed(() => {
        return this.eventForm.get('enableWaitlist')?.value === true;
    });

    public onSave(): void {
        if (this.eventForm.invalid) {
            this.eventForm.markAllAsTouched();
            return;
        }

        const payload = this.preparePayload();
        const request$ = this.isEditMode()
            ? this.eventService.updateEvent(this.eventId()!, payload)
            : this.eventService.createEvent(payload);

        request$
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => this.router.navigate(['/event-management/list']))
            )
            .subscribe();
    }

    private preparePayload(): any {
        const raw = this.eventForm.getRawValue();
        return {
            title: raw.title,
            description: raw.description,
            startDateTime: this.combineDateAndTime(raw.startDate, raw.startTime),
            endDateTime: this.combineDateAndTime(raw.endDate, raw.endTime),
            category: raw.category,
            location: {
                venueName: raw.venueName,
                address: raw.address,
                city: raw.city,
                room: raw.roomNumber,
                floor: raw.floor,
                type: raw.locationType === 'In-Person' ? 0 : 1,
            },
            capacitySettings: {
                maxCapacity: raw.maxCapacity,
                minCapacity: raw.minParticipants,
                isWaitlistEnabled: raw.enableWaitlist,
                waitlistCapacity: raw.maxWaitlistSize,
                isAutoApproveEnabled: raw.autoApprove,
            },
            maxCapacity: raw.maxCapacity,
            activities: raw.activities,
            speakers: raw.speakers,
            imageUrl: this.imagePreview(),
        };
    }

    public onCancel(): void {
        window.history.back();
    }

    private combineDateAndTime(date: Date, time: Date): string {
        if (!date || !time) return '';
        const d = new Date(date);
        d.setHours(time.getHours(), time.getMinutes(), 0, 0);
        return d.toISOString();
    }

    public onPublish(): void {
        if (this.eventForm.valid) {
            const formValue = this.eventForm.getRawValue();
            const payload = {
                ...formValue,
                status: 'Published',
                activities: formValue.activities.map((act: any) => ({
                    ...act,
                    startTime:
                        act.startTime instanceof Date ? act.startTime.toISOString() : act.startTime,
                })),
            };
            console.log('Publishing Payload:', payload);
        } else {
            this.eventForm.markAllAsTouched();
        }
    }

    public onImageSelect(event: any): void {
        const file = event.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e: any) => {
                this.imagePreview.set(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    }

    public addSpeaker() {
        this.speakers.push(
            this.fb.group({
                name: ['', Validators.required],
                role: ['', Validators.required],
                imageUrl: [null],
            })
        );
    }

    public removeSpeaker(index: number): void {
        this.speakers.removeAt(index);
    }

    public onSpeakerImageSelect(event: any, index: number): void {
        const file = event.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e: any) => {
                this.speakers.at(index).get('image')?.setValue(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    }
}

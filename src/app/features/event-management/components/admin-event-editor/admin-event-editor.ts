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
import { catchError, EMPTY, finalize, tap } from 'rxjs';
import { dateRangeValidator } from '../../../../shared/validators/date.validator';
import { combineDateAndTime, getControlError } from '../../../../shared/utils/control-getter.util';
import { ImageBackend } from '../../../../shared/services/image';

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
    private imageService = inject(ImageBackend);

    public isImageUploading = signal(false);
    public isEditMode = signal(false);
    public eventId = signal<number | null>(null);
    public imagePreview = signal<string | null>(null);
    public isLoading = this.eventService.loading;

    private categoryMap: Record<string, number> = {
        Workshop: 1,
        'Team Building': 2,
        Social: 3,
        Sports: 4,
    };

    public categories = signal<{ label: string; value: number }[]>([]);

    public locationTypes = signal([
        { label: 'In-Person', value: 'In-Person' },
        { label: 'Virtual', value: 'Virtual' },
        { label: 'Hybrid', value: 'Hybrid' },
    ]);

    ngOnInit(): void {
        this.eventService
            .getCategories()
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((cats) => {
                    const mappedCats = cats.map((c) => ({ label: c.name, value: c.id }));
                    this.categories.set(mappedCats);
                })
            )
            .subscribe();

        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode.set(true);
            this.eventId.set(Number(id));
            this.loadEventData(Number(id));
        }
    }

    private setActivities(activities: any[]) {
        this.activities.clear();
        activities.forEach((act) => {
            this.activities.push(
                this.fb.group({
                    title: [act.title, Validators.required],
                    location: [act.location],
                    startTime: [new Date(act.startTime), Validators.required],
                    durationMinutes: [act.durationMinutes],
                    description: [act.description],
                })
            );
        });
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

    public eventForm: FormGroup = this.fb.group(
        {
            title: ['', [Validators.required, Validators.minLength(5)]],
            category: [null, [Validators.required]],
            description: ['', [Validators.required, Validators.minLength(10)]],

            startDate: [null, [Validators.required]],
            startTime: [null, [Validators.required]],
            endDate: [null, [Validators.required]],
            endTime: [null, [Validators.required]],

            registrationDeadlineDate: [null],
            registrationDeadlineTime: [null],

            locationType: ['In-Person', [Validators.required]],
            venueName: ['', [Validators.required]],
            address: ['', [Validators.required]],
            city: ['', [Validators.required]],
            roomNumber: ['', [Validators.required]],
            floor: ['', [Validators.required]],
            locationNotes: [''],
            notifRegister: [true],
            notif24h: [true],
            notif1h: [true],
            notifWaitlist: [true],
            notifUpdates: [true],
            maxCapacity: [null, [Validators.required, Validators.min(1)]],
            minParticipants: [null, [Validators.required, Validators.min(0)]],
            enableWaitlist: [false],
            maxWaitlistSize: [null],
            autoApprove: [true],
            activities: this.fb.array([]),
            speakers: this.fb.array([]),
        },
        { validators: dateRangeValidator }
    );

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
                        category: event.categoryId,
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
                location: [''],
                startTime: [null, Validators.required],
                durationMinutes: [30, [Validators.required, Validators.min(1)]],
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

        const eventStart = combineDateAndTime(raw.startDate, raw.startTime);
        const eventEnd = combineDateAndTime(raw.endDate, raw.endTime);

        const activitiesPayload = raw.activities.map((act: any) => {
            const correctActivityTime = combineDateAndTime(raw.startDate, act.startTime);

            return {
                title: act.title,
                description: act.description,
                location: act.location,
                durationMinutes: act.durationMinutes,
                startTime: correctActivityTime,
            };
        });

        return {
            title: raw.title,
            description: raw.description,
            startDateTime: eventStart,
            endDateTime: eventEnd,
            category: raw.category,
            imageUrl: this.imagePreview(),
            location: {
                venueName: raw.venueName,
                address: raw.address,
                city: raw.city,
                room: raw.roomNumber,
                floor: raw.floor,
                type: raw.locationType === 'Virtual' ? 1 : 0,
            },
            capacitySettings: {
                maxCapacity: raw.maxCapacity,
                minCapacity: raw.minParticipants || 0,
                isWaitlistEnabled: raw.enableWaitlist,
                waitlistCapacity: raw.maxWaitlistSize || 0,
                isAutoApproveEnabled: raw.autoApprove,
            },
            notificationSettings: {
                isRegistrationConfirmation: raw.notifRegister,
                is24HourReminder: raw.notif24h,
                is1HourReminder: raw.notif1h,
                isWaitListUpdateNotified: raw.notifWaitlist,
                isEventUpdateNotified: raw.notifUpdates,
            },
            activities: activitiesPayload,
            speakers: raw.speakers,
        };
    }

    public onCancel(): void {
        window.history.back();
    }

    public onPublish(): void {
        if (this.eventForm.invalid) {
            this.eventForm.markAllAsTouched();
            return;
        }

        const payload = this.preparePayload();

        console.log('Sending Payload:', payload);

        const request$ = this.isEditMode()
            ? this.eventService.updateEvent(this.eventId()!, payload)
            : this.eventService.createEvent(payload);

        request$
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => this.router.navigate(['/event-management/list'])),
                catchError((err) => {
                    console.error('Failed to save event!', err);
                    return EMPTY;
                })
            )
            .subscribe();
    }

    public onImageSelect(event: any): void {
        const file = event.files[0];
        if (!file) return;

        this.isImageUploading.set(true);

        this.imageService
            .uploadImage(file)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((response) => {
                    this.eventForm.patchValue({ imageUrl: response.url });
                    this.imagePreview.set(response.url);
                }),
                finalize(() => this.isImageUploading.set(false))
            )
            .subscribe();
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
        if (!file) return;

        this.isImageUploading.set(true);

        this.imageService
            .uploadImage(file)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((response) => {
                    this.speakers.at(index).patchValue({ imageUrl: response.url });
                }),
                finalize(() => this.isImageUploading.set(false))
            )
            .subscribe();
    }

    public hasError(path: string): boolean {
        return getControlError(this.eventForm, path);
    }
}

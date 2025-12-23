import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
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
export class AdminEventEditor {
    private fb = inject(FormBuilder);
    public isWaitlistEnabled = signal(true);
    public imagePreview = signal<string | null>(null);

    public eventForm: FormGroup = this.fb.group({
        title: ['', [Validators.required]],
        category: [null, [Validators.required]],
        description: [''],
        activities: this.fb.array([]),
        startDate: [null, [Validators.required]],
        endDate: [null, [Validators.required]],
        startTime: [null, [Validators.required]],
        endTime: [null, [Validators.required]],
        registrationDeadlineDate: [null, [Validators.required]],
        registrationDeadlineTime: [null, [Validators.required]],
        locationType: ['In-Person'],
        venueName: [''],
        address: [''],
        city: [''],
        roomNumber: [''],
        floor: [''],
        locationNotes: [''],
        maxCapacity: [null, [Validators.required, Validators.min(1)]],
        minParticipants: [null],
        enableWaitlist: [false],
        maxWaitlistSize: [null],
        autoApprove: [true],
        notifRegister: [false],
        notif24h: [false],
        notif1h: [false],
        notifWaitlist: [false],
        notifUpdates: [false],
        speakers: this.fb.array([]),
    });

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

    get activities(): FormArray {
        return this.eventForm.get('activities') as FormArray;
    }

    get speakers(): FormArray {
        return this.eventForm.get('speakers') as FormArray;
    }

    public addActivity(): void {
        if (this.activities.length < 10) {
            const activityForm = this.fb.group({
                title: ['', Validators.required],
                description: [''],
                startTime: [null, Validators.required],
                durationMinutes: [0, [Validators.required, Validators.min(0)]],
                location: [''],
            });
            this.activities.push(activityForm);
        }
    }

    public removeActivity(index: number): void {
        this.activities.removeAt(index);
    }

    public onSave(): void {
        if (this.eventForm.valid) {
            const formValue = this.eventForm.getRawValue();

            const payload = {
                ...formValue,
                activities: formValue.activities.map((act: any) => ({
                    ...act,
                    startTime:
                        act.startTime instanceof Date ? act.startTime.toISOString() : act.startTime,
                })),
            };

            console.log('Final Payload:', payload);
        } else {
            this.eventForm.markAllAsTouched();
        }
    }

    public onCancel(): void {
        window.history.back();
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

    public addSpeaker(): void {
        const speakerForm = this.fb.group({
            name: ['', Validators.required],
            role: ['', Validators.required],
            image: [null],
        });
        this.speakers.push(speakerForm);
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

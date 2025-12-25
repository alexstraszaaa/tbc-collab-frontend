import {
    AbstractControl,
    ValidationErrors,
    Validators,
    FormArray,
    FormBuilder,
} from '@angular/forms';

export function getControlError(form: AbstractControl, controlPath: string): boolean {
    const control = form.get(controlPath);
    return !!(control && control.invalid && (control.dirty || control.touched));
}

export function dateRangeValidator(group: AbstractControl): ValidationErrors | null {
    const startDate = group.get('startDate')?.value;
    const startTime = group.get('startTime')?.value;
    const endDate = group.get('endDate')?.value;
    const endTime = group.get('endTime')?.value;

    if (!startDate || !endDate) return null;

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (startTime instanceof Date) start.setHours(startTime.getHours(), startTime.getMinutes());
    if (endTime instanceof Date) end.setHours(endTime.getHours(), endTime.getMinutes());

    return end < start ? { dateInvalid: true } : null;
}

export function combineDateAndTime(
    dateSource: Date | string | null,
    timeSource: Date | string | null
): string {
    if (!dateSource || !timeSource) return '';
    const d = new Date(dateSource);
    const t = new Date(timeSource);
    d.setHours(t.getHours(), t.getMinutes(), 0, 0);
    return d.toISOString();
}

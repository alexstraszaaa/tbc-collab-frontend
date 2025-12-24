import { AbstractControl, ValidationErrors } from '@angular/forms';

export function dateRangeValidator(group: AbstractControl): ValidationErrors | null {
    const start = group.get('startDate')?.value;
    const end = group.get('endDate')?.value;
    if (start && end && new Date(end) < new Date(start)) {
        return { dateInvalid: true };
    }
    return null;
}

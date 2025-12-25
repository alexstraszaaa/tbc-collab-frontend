import { FormGroup } from '@angular/forms';

export function sanitizeDate(dateStr: string | null | undefined): string {
    if (!dateStr) return '';

    if (dateStr.length > 19) {
        return dateStr.substring(0, 19);
    }

    return dateStr;
}

export function preventEmojis(event: Event, form: FormGroup): void {
    const input = event.target as HTMLInputElement;
    const controlName = input.getAttribute('formControlName');

    const regex = /\p{Extended_Pictographic}/gu;

    if (regex.test(input.value)) {
        const sanitizedValue = input.value.replace(regex, '');

        input.value = sanitizedValue;

        if (controlName) {
            form.get(controlName)?.setValue(sanitizedValue, { emitEvent: false });
        }
    }
}

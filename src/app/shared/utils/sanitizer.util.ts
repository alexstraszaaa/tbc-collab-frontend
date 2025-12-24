export function sanitizeDate(dateStr: string | null | undefined): string {
    if (!dateStr) return '';

    if (dateStr.length > 19) {
        return dateStr.substring(0, 19);
    }

    return dateStr;
}

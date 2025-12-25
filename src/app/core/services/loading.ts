import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class Loading {
    private activeRequests = signal(0);

    public readonly isLoading = () => this.activeRequests() > 0;

    show() {
        this.activeRequests.update((count) => count + 1);
    }

    hide() {
        this.activeRequests.update((count) => Math.max(0, count - 1));
    }
}

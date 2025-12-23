import { Component, computed, inject, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BadgeModule } from 'primeng/badge';
import { MenuModule } from 'primeng/menu';
import { ButtonModule } from 'primeng/button';
import { MenuItem } from 'primeng/api';
import { Auth } from '../../../core/services/auth';
import { Menu } from 'primeng/menu';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive, BadgeModule, MenuModule, ButtonModule],
    templateUrl: './header.html',
    styleUrl: './header.scss',
})
export class Header {
    @ViewChild('menu') menu!: Menu;
    private authService = inject(Auth);
    public currentUser = this.authService.currentUser;
    public isMenuOpen = signal(false);

    // public isAdmin = computed(() => {
    //     const user = this.currentUser();
    //     return user?.role === 'Admin';
    // });

    public isAdmin = signal(true);

    public userMenuItems: MenuItem[] = [
        {
            label: 'Logout',
            icon: 'pi pi-sign-out',
            command: () => {
                this.logout();
            },
        },
    ];

    public logout() {
        this.authService.logout();
    }

    public toggleMenu() {
        this.isMenuOpen.update((open) => !open);
    }

    public closeMenu() {
        this.isMenuOpen.set(false);
    }
}

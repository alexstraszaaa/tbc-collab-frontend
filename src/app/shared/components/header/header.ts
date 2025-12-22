import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BadgeModule } from 'primeng/badge';
import { MenuModule } from 'primeng/menu';
import { ButtonModule } from 'primeng/button';
import { MenuItem } from 'primeng/api';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive, BadgeModule, MenuModule, ButtonModule],
    templateUrl: './header.html',
    styleUrl: './header.scss',
})
export class Header {
    public isMenuOpen = signal(false);
    public user = signal({
        name: 'Sarah Johnson',
        role: 'Employee',
    });

    isAdmin: boolean = localStorage.getItem('isAdmin') === 'true' ? true : false;

    public userMenuItems: MenuItem[] = [
        { label: 'Profile', icon: 'pi pi-user' },
        { label: 'Settings', icon: 'pi pi-cog' },
        { separator: true },
        { label: 'Logout', icon: 'pi pi-sign-out' },
    ];

    public toggleMenu() {
        this.isMenuOpen.update((open) => !open);
    }

    public closeMenu() {
        this.isMenuOpen.set(false);
    }
}

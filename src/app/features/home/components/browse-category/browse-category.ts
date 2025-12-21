import { Component, signal } from '@angular/core';
import { ICategory } from './interfaces/browse-category.interface';
import { CategoryItem } from './category-item/category-item';

const MOCK_CATEGORIES: ICategory[] = [
    { id: 'c1', name: 'Team Building', count: 12, icon: 'pi pi-users' },
    { id: 'c2', name: 'Workshops', count: 8, icon: 'pi pi-ticket' },
    { id: 'c3', name: 'Conferences', count: 5, icon: 'pi pi-megaphone' },
    { id: 'c4', name: 'Networking', count: 15, icon: 'pi pi-comments' },
    { id: 'c5', name: 'Training', count: 6, icon: 'pi pi-book' },
];

@Component({
    selector: 'app-browse-category',
    imports: [CategoryItem],
    templateUrl: './browse-category.html',
    styleUrl: './browse-category.scss',
})
export class BrowseCategory {
    public categories = signal<ICategory[]>(MOCK_CATEGORIES);
}

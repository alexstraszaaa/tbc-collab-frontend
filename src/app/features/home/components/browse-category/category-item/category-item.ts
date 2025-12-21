import { Component, input } from '@angular/core';
import { ICategory } from '../interfaces/browse-category.interface';

@Component({
    selector: 'app-category-item',
    imports: [],
    templateUrl: './category-item.html',
    styleUrl: './category-item.scss',
})
export class CategoryItem {
    category = input.required<ICategory>();
}

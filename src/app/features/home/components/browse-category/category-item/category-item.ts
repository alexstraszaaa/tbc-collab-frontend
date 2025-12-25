import { Component, effect, input } from '@angular/core';
import { ICategory } from '../../../../../shared/models/category.model';
@Component({
    selector: 'app-category-item',
    imports: [],
    templateUrl: './category-item.html',
    styleUrl: './category-item.scss',
})
export class CategoryItem {
    category = input.required<ICategory>();
    
}

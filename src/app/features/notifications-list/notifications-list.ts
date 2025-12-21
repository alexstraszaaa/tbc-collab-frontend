import { Component } from '@angular/core';
import { NotificationFilters } from "./components/notification-filters/notification-filters";
import { NotificationItem } from "./components/notification-item/notification-item";

@Component({
  selector: 'app-notifications-list',
  imports: [NotificationFilters, NotificationItem],
  templateUrl: './notifications-list.html',
  styleUrl: './notifications-list.scss',
})
export class NotificationsList {

}

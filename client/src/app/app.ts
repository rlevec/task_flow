import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NotificationCenterComponent } from './shared/components/notification-center/notification-center.component';
import { ModalComponent } from './shared/components/modal/modal.component';

@Component({
  imports: [RouterOutlet, NotificationCenterComponent, ModalComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-angular-app');
}

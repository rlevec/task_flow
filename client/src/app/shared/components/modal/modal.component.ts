import { Component, inject } from '@angular/core';
import { ModalService } from '../../../core/services/modal.service';
import { ButtonComponent } from '../button/button.component';
import { NgComponentOutlet } from '@angular/common';
import { lucideX } from '@ng-icons/lucide';

@Component({
  selector: 'modal-component',
  standalone: true,
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  imports: [ButtonComponent, NgComponentOutlet],
})
export class ModalComponent {
  private readonly modalService = inject(ModalService);
  readonly closeIcon = lucideX;
}

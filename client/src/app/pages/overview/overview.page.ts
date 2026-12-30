import { Component, inject } from '@angular/core';
import { ModalTest } from './modal-test.component';
import { ModalService } from '../../core/services/modal.service';

@Component({
  standalone: true,
  selector: 'overview-page',
  templateUrl: './overview.page.html',
})
export class OverviewPage {
  private readonly modalService = inject(ModalService);

  openTestModal(): void {
    this.modalService
      .open(ModalTest, {
        title: 'Test Modal',
        data: { initialName: 'Alice' },
        disableClose: false,
      })
      .subscribe((result) => {
        console.log('Modal closed with:', result);
      });
  }
}

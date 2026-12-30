import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'modal-test',
  template: `
    <div class="modal-test">
      <h2>TEST MODAL</h2>

      <label>
        Name
        <input type="text" placeholder="Enter your name" />
      </label>

      <label>
        Email
        <input type="email" placeholder="Enter your email" />
      </label>

      <label>
        Password
        <input type="password" placeholder="Enter your password" />
      </label>
    </div>
  `,
  styles: [
    `
      .modal-test {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1rem;
      }

      label {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
    `,
  ],
})
export class ModalTest {}

import { Component, inject } from '@angular/core';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  template: `
    @if (toast.message(); as message) {
      <div
        class="toast"
        [class.toast-error]="toast.type() === 'error'"
        [attr.role]="toast.type() === 'error' ? 'alert' : 'status'"
      >
        {{ message }}
      </div>
    }
  `,
  styleUrl: './toast.component.css',
})
export class ToastComponent {
  protected readonly toast = inject(ToastService);
}

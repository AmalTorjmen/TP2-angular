import { Service, signal } from '@angular/core';

export type ToastType = 'success' | 'error';

const TOAST_DURATION_MS = 4000;

@Service()
export class ToastService {
  private readonly _message = signal<string | null>(null);
  private readonly _type = signal<ToastType>('success');
  private timer?: ReturnType<typeof setTimeout>;

  readonly message = this._message.asReadonly();
  readonly type = this._type.asReadonly();

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  private show(message: string, type: ToastType): void {
    clearTimeout(this.timer);
    this._type.set(type);
    this._message.set(message);
    this.timer = setTimeout(() => this._message.set(null), TOAST_DURATION_MS);
  }
}

import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('shows a message then hides it after 4 s', () => {
    const toast = TestBed.inject(ToastService);
    toast.error('oops');
    expect(toast.message()).toBe('oops');
    expect(toast.type()).toBe('error');
    vi.advanceTimersByTime(4000);
    expect(toast.message()).toBeNull();
  });
});

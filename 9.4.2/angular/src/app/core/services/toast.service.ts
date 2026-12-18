import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private readonly messageSubject = new BehaviorSubject<string | null>(null);
  readonly message$ = this.messageSubject.asObservable();
  private timer: ReturnType<typeof setTimeout> | null = null;

  show(message: string): void {
    this.messageSubject.next(message);
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => {
      this.messageSubject.next(null);
    }, 2600);
  }

  async copyText(value: string, label = 'Copied to clipboard'): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      this.show(label);
    } catch {
      this.show(`Copy: ${value}`);
    }
  }
}

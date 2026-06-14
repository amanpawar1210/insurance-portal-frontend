import { Injectable, signal } from '@angular/core';
export interface Toast { id: string; type: 'success'|'error'|'warning'|'info'; title: string; message?: string; }
@Injectable({ providedIn: 'root' })
export class ToastService {
  private _t = signal<Toast[]>([]);
  readonly toasts = this._t.asReadonly();
  private add(type: Toast['type'], title: string, message?: string, ms = 4000) {
    const id = Math.random().toString(36).slice(2);
    this._t.update(ts => [...ts, { id, type, title, message }]);
    setTimeout(() => this.dismiss(id), ms);
  }
  success(title: string, msg?: string) { this.add('success', title, msg); }
  error(title: string, msg?: string)   { this.add('error', title, msg, 7000); }
  warning(title: string, msg?: string) { this.add('warning', title, msg); }
  info(title: string, msg?: string)    { this.add('info', title, msg); }
  dismiss(id: string) { this._t.update(ts => ts.filter(t => t.id !== id)); }
}

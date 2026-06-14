import { Component, inject } from '@angular/core';
import { ToastService, Toast } from '../../../services/toast.service';
@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="fixed bottom-5 right-5 z-[200] flex flex-col gap-2.5 pointer-events-none">
      @for (t of ts.toasts(); track t.id) {
        <div class="toast-in pointer-events-auto max-w-xs w-full rounded-2xl shadow-2xl overflow-hidden border" [class]="bg(t.type)">
          <div class="flex items-start gap-3 p-4">
            <div class="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5" [class]="ic(t.type)">
              @if (t.type==='success') {
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
              } @else if (t.type==='error') {
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
              } @else if (t.type==='warning') {
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
              } @else {
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              }
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-slate-800">{{ t.title }}</p>
              @if (t.message) { <p class="text-xs text-slate-500 mt-0.5">{{ t.message }}</p> }
            </div>
            <button (click)="ts.dismiss(t.id)" class="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0 mt-0.5">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
      }
    </div>
  `
})
export class ToastComponent {
  ts = inject(ToastService);
  bg(t: string) {
    return { success:'bg-white border-emerald-200', error:'bg-white border-red-200', warning:'bg-white border-amber-200', info:'bg-white border-blue-200' }[t] ?? 'bg-white border-slate-200';
  }
  ic(t: string) {
    return { success:'bg-emerald-100 text-emerald-600', error:'bg-red-100 text-red-600', warning:'bg-amber-100 text-amber-600', info:'bg-blue-100 text-blue-600' }[t] ?? 'bg-slate-100 text-slate-600';
  }
}

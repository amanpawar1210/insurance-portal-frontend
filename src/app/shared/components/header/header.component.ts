import { Component, inject, signal, computed, DestroyRef } from '@angular/core';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../../services/auth.service';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="bg-white border-b border-slate-100 px-6 py-3.5 flex items-center justify-between flex-shrink-0 z-10">
      <div class="flex items-center gap-3">
        <div>
          <h2 class="text-base font-bold text-slate-800 leading-tight">{{ title() }}</h2>
          <nav class="flex items-center gap-1.5 mt-0.5">
            @for (c of crumbs(); track c.label; let last = $last) {
              @if (!last) {
                <a [routerLink]="c.path" class="text-[10px] text-blue-500 hover:text-blue-700 font-medium hover:underline">{{ c.label }}</a>
                <span class="text-slate-300 text-[10px]">›</span>
              } @else {
                <span class="text-[10px] text-slate-400 font-medium">{{ c.label }}</span>
              }
            }
          </nav>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <div class="hidden sm:block text-right">
          <p class="text-sm font-semibold text-slate-700 leading-tight">{{ auth.currentUser()?.name }}</p>
          <p class="text-[10px] text-slate-400 capitalize">{{ auth.currentUser()?.role }}</p>
        </div>
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-md shadow-blue-200 flex-shrink-0">
          <span class="text-white text-sm font-bold">{{ (auth.currentUser()?.name ?? 'U').charAt(0) }}</span>
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent {
  auth = inject(AuthService);
  private router = inject(Router);
  private destroy = inject(DestroyRef);
  private url = signal(this.router.url);
  constructor() {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd), takeUntilDestroyed(this.destroy))
      .subscribe(e => this.url.set((e as NavigationEnd).urlAfterRedirects));
  }
  title = computed(() => {
    const u = this.url();
    if (u.includes('/dashboard'))         return 'Dashboard';
    if (u.includes('/quotes/create'))     return 'New Quote';
    if (u.includes('/quotes') && u.includes('/edit')) return 'Edit Quote';
    if (/\/quotes\/[^/]+$/.test(u))    return 'Quote Details';
    if (u.includes('/quotes'))            return 'Quotes';
    if (u.includes('/proposals/create')) return 'New Proposal';
    if (u.includes('/proposals') && u.includes('/edit')) return 'Edit Proposal';
    if (/\/proposals\/[^/]+$/.test(u)) return 'Proposal Details';
    if (u.includes('/proposals'))         return 'Proposals';
    if (u.includes('/policies/create'))  return 'New Policy';
    if (u.includes('/policies') && u.includes('/edit')) return 'Edit Policy';
    if (/\/policies\/[^/]+$/.test(u))  return 'Policy Details';
    if (u.includes('/policies'))          return 'Policies';
    if (u.includes('/admin/users'))       return 'User Management';
    return 'Dashboard';
  });
  crumbs = computed(() => {
    const u = this.url(), home = { label:'Home', path:'/dashboard' };
    if (u.includes('/dashboard')) return [home, { label:'Dashboard', path:'/dashboard' }];
    if (u.includes('/quotes/create')) return [home, { label:'Quotes', path:'/quotes' }, { label:'New', path:'' }];
    if (u.includes('/quotes') && u.includes('/edit')) return [home, { label:'Quotes', path:'/quotes' }, { label:'Edit', path:'' }];
    if (/\/quotes\/[^/]+$/.test(u))  return [home, { label:'Quotes', path:'/quotes' }, { label:'Details', path:'' }];
    if (u.includes('/quotes'))           return [home, { label:'Quotes', path:'/quotes' }];
    if (u.includes('/proposals/create')) return [home, { label:'Proposals', path:'/proposals' }, { label:'New', path:'' }];
    if (u.includes('/proposals') && u.includes('/edit')) return [home, { label:'Proposals', path:'/proposals' }, { label:'Edit', path:'' }];
    if (/\/proposals\/[^/]+$/.test(u)) return [home, { label:'Proposals', path:'/proposals' }, { label:'Details', path:'' }];
    if (u.includes('/proposals'))         return [home, { label:'Proposals', path:'/proposals' }];
    if (u.includes('/policies/create'))  return [home, { label:'Policies', path:'/policies' }, { label:'New', path:'' }];
    if (u.includes('/policies') && u.includes('/edit')) return [home, { label:'Policies', path:'/policies' }, { label:'Edit', path:'' }];
    if (/\/policies\/[^/]+$/.test(u))  return [home, { label:'Policies', path:'/policies' }, { label:'Details', path:'' }];
    if (u.includes('/policies'))          return [home, { label:'Policies', path:'/policies' }];
    if (u.includes('/admin'))             return [home, { label:'Admin', path:'/admin' }, { label:'Users', path:'/admin/users' }];
    return [home];
  });
}

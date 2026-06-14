import { Component, inject, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="w-64 bg-slate-950 h-full flex flex-col flex-shrink-0 border-r border-white/5">
      <!-- Logo -->
      <div class="px-5 py-6 border-b border-white/5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-900/40 flex-shrink-0">
            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
          </div>
          <div>
            <span class="text-white font-bold text-sm tracking-tight">InsureAdmin</span>
            <p class="text-slate-500 text-[10px] font-medium tracking-wide">v2 Professional</p>
          </div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 px-3 py-4 overflow-y-auto space-y-5">
        <!-- Overview -->
        <div>
          <p class="text-slate-600 text-[9px] font-bold uppercase tracking-[0.15em] px-3 mb-1.5">Overview</p>
          <a #r0="routerLinkActive" routerLink="/dashboard" routerLinkActive [routerLinkActiveOptions]="{exact:true}"
             [class]="r0.isActive ? activeLink : defLink">
            <svg class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
            Dashboard
          </a>
        </div>

        <!-- Pipeline -->
        <div>
          <p class="text-slate-600 text-[9px] font-bold uppercase tracking-[0.15em] px-3 mb-1.5">Pipeline</p>
          <a #r1="routerLinkActive" routerLink="/quotes" routerLinkActive [class]="r1.isActive ? activeLink : defLink">
            <svg class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
            </svg>
            Quotes
          </a>
          <a #r2="routerLinkActive" routerLink="/proposals" routerLinkActive [class]="r2.isActive ? activeLink : defLink">
            <svg class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            Proposals
          </a>
          <a #r3="routerLinkActive" routerLink="/policies" routerLinkActive [class]="r3.isActive ? activeLink : defLink">
            <svg class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
            Policies
          </a>
        </div>

        <!-- Admin -->
        @if (isAdmin()) {
          <div>
            <p class="text-slate-600 text-[9px] font-bold uppercase tracking-[0.15em] px-3 mb-1.5">Administration</p>
            <a #r4="routerLinkActive" routerLink="/admin/users" routerLinkActive [class]="r4.isActive ? activeLink : defLink">
              <svg class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
              Users
            </a>
          </div>
        }
      </nav>

      <!-- User Footer -->
      <div class="px-3 py-4 border-t border-white/5">
        <div class="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5 mb-2">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center flex-shrink-0">
            <span class="text-white text-xs font-bold">{{ initial() }}</span>
          </div>
          <div class="min-w-0 flex-1">
            <p class="text-white text-xs font-semibold truncate">{{ name() }}</p>
            <p class="text-slate-500 text-[10px] truncate capitalize">{{ role() }}</p>
          </div>
        </div>
        <button (click)="logout()" class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-500 hover:bg-red-500/10 hover:text-red-400 transition-colors text-xs font-medium">
          <svg class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
          </svg>
          Sign Out
        </button>
      </div>
    </aside>
  `
})
export class SidebarComponent {
  private auth = inject(AuthService);
  name    = () => this.auth.currentUser()?.name ?? 'User';
  role    = () => this.auth.currentUser()?.role ?? 'agent';
  initial = () => (this.auth.currentUser()?.name ?? 'U').charAt(0).toUpperCase();
  isAdmin = () => this.auth.isAdmin();
  logout() { this.auth.logout(); }
  readonly activeLink = 'flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold mb-0.5';
  readonly defLink    = 'flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-white/6 hover:text-white text-xs font-medium transition-colors mb-0.5';
}

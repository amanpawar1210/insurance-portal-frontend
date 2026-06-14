import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { ToastComponent } from '../../shared/components/toast/toast.component';
@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent, ToastComponent],
  template: `
    <div class="flex h-screen bg-slate-50 overflow-hidden">
      <app-sidebar />
      <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        <app-header />
        <main class="flex-1 overflow-y-auto p-6 lg:p-8">
          <router-outlet />
        </main>
      </div>
    </div>
    <app-toast />
  `
})
export class MainLayoutComponent {}

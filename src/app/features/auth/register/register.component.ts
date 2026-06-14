import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
@Component({ selector:'app-register', standalone:true, imports:[FormsModule,RouterLink],
  template:`
<div class="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center p-4">
  <div class="w-full max-w-md">
    <div class="text-center mb-8">
      <div class="inline-flex w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl items-center justify-center mb-5 shadow-xl shadow-blue-900/40">
        <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
        </svg>
      </div>
      <h1 class="text-2xl font-bold text-white tracking-tight">InsureAdmin v2</h1>
      <p class="text-slate-400 text-sm mt-1">Professional Insurance Management</p>
    </div>
    <div class="bg-white rounded-3xl shadow-2xl p-8">
      <h2 class="text-xl font-bold text-slate-800 mb-1">Create Account</h2>
      <p class="text-slate-500 text-sm mb-6">Join your team on InsureAdmin</p>
      @if (error()) {
        <div class="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-5 text-sm">
          <svg class="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>
          {{ error() }}
        </div>
      }
      <form (ngSubmit)="submit()">
        <div class="mb-4">
          <label class="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
          <input type="text" name="name" [(ngModel)]="name" required placeholder="John Smith"
            class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all bg-slate-50 focus:bg-white"/>
        </div>
        <div class="mb-4">
          <label class="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
          <input type="email" name="email" [(ngModel)]="email" required placeholder="you@company.com"
            class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all bg-slate-50 focus:bg-white"/>
        </div>
        <div class="mb-4">
          <label class="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
          <input type="password" name="password" [(ngModel)]="password" required placeholder="Min. 6 characters"
            class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all bg-slate-50 focus:bg-white"/>
        </div>
        <div class="mb-6">
          <label class="block text-sm font-semibold text-slate-700 mb-1.5">Confirm Password</label>
          <input type="password" name="confirm" [(ngModel)]="confirm" required placeholder="Repeat password"
            class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all bg-slate-50 focus:bg-white"/>
        </div>
        <button type="submit" [disabled]="loading()"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60 shadow-md shadow-blue-200">
          @if (loading()) {
            <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
            Creating account...
          } @else { Create Account }
        </button>
      </form>
      <p class="text-center text-sm text-slate-500 mt-6">Already have an account? <a routerLink="/auth/login" class="text-blue-600 font-semibold hover:underline">Sign In</a></p>
    </div>
  </div>
</div>` })
export class RegisterComponent {
  name=''; email=''; password=''; confirm='';
  loading=signal(false); error=signal('');
  private auth=inject(AuthService); private router=inject(Router);
  submit(){
    if(!this.name||!this.email||!this.password||!this.confirm){this.error.set('All fields are required.');return;}
    if(this.password!==this.confirm){this.error.set('Passwords do not match.');return;}
    if(this.password.length<6){this.error.set('Password must be at least 6 characters.');return;}
    this.loading.set(true); this.error.set('');
    this.auth.register(this.name,this.email,this.password,this.confirm).subscribe({
      next:()=>this.router.navigate(['/dashboard']),
      error:e=>{this.error.set(e.error?.message||'Registration failed.');this.loading.set(false);}
    });
  }
}

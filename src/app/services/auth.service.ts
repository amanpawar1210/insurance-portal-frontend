import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { User, AuthData, ApiResponse } from '../models/user.model';
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API = 'http://localhost:3000/api';
  private http = inject(HttpClient); private router = inject(Router);
  private _u = signal<User|null>(null); private _t = signal<string|null>(null);
  readonly currentUser = this._u.asReadonly();
  readonly isAuthenticated = computed(() => !!this._t());
  readonly isAdmin = computed(() => this._u()?.role === 'admin');
  constructor() { this.load(); }
  private load() { try { const t=localStorage.getItem('ins_t'), u=localStorage.getItem('ins_u'); if(t&&u){this._t.set(t);this._u.set(JSON.parse(u));} } catch { this.clear(); } }
  private save(t:string,u:User) { localStorage.setItem('ins_t',t); localStorage.setItem('ins_u',JSON.stringify(u)); }
  private clear() { localStorage.removeItem('ins_t'); localStorage.removeItem('ins_u'); }
  getToken() { return this._t(); }
  login(email:string,password:string) { return this.http.post<ApiResponse<AuthData>>(`${this.API}/auth/login`,{email,password}).pipe(tap(r=>{if(r.success&&r.data){this._t.set(r.data.token);this._u.set(r.data.user);this.save(r.data.token,r.data.user);}})); }
  register(name:string,email:string,password:string,confirmPassword:string) { return this.http.post<ApiResponse<AuthData>>(`${this.API}/auth/register`,{name,email,password,confirmPassword}).pipe(tap(r=>{if(r.success&&r.data){this._t.set(r.data.token);this._u.set(r.data.user);this.save(r.data.token,r.data.user);}})); }
  logout() { this._t.set(null); this._u.set(null); this.clear(); this.router.navigate(['/auth/login']); }
}

import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/user.model';
@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly API = 'http://localhost:3000/api/admin';
  private http = inject(HttpClient);
  private p(params: Record<string,unknown> = {}) { let hp = new HttpParams(); Object.entries(params).forEach(([k,v])=>{ if(v!=null&&v!=='') hp=hp.set(k,String(v)); }); return hp; }
  getUsers(params?: Record<string,unknown>): Observable<ApiResponse<any>> { return this.http.get<ApiResponse<any>>(this.API+'/users', { params: this.p(params) }); }
  getUser(id: string): Observable<ApiResponse<any>> { return this.http.get<ApiResponse<any>>(`${this.API}/users/${id}`); }
  createUser(data: unknown): Observable<ApiResponse<any>> { return this.http.post<ApiResponse<any>>(this.API+'/users', data); }
  deleteUser(id: string): Observable<ApiResponse<any>> { return this.http.delete<ApiResponse<any>>(`${this.API}/users/${id}`); }
  updateRole(id: string, role: string): Observable<ApiResponse<any>> { return this.http.patch<ApiResponse<any>>(`${this.API}/users/${id}/role`, { role }); }
  getStats(): Observable<ApiResponse<any>> { return this.http.get<ApiResponse<any>>(this.API+'/stats'); }
}

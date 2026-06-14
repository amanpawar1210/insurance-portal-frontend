import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/user.model';
@Injectable({ providedIn: 'root' })
export class ProposalService {
  private readonly API = 'http://localhost:3000/api/proposals';
  private http = inject(HttpClient);
  private p(params: Record<string,unknown> = {}) {
    let hp = new HttpParams();
    Object.entries(params).forEach(([k,v]) => { if(v!=null&&v!=='') hp=hp.set(k,String(v)); });
    return hp;
  }
  getAll(params?: Record<string,unknown>): Observable<ApiResponse<any>> { return this.http.get<ApiResponse<any>>(this.API, { params: this.p(params) }); }
  getOne(id: string): Observable<ApiResponse<any>> { return this.http.get<ApiResponse<any>>(`${this.API}/${id}`); }
  create(data: Partial<any>): Observable<ApiResponse<any>> { return this.http.post<ApiResponse<any>>(this.API, data); }
  update(id: string, data: Partial<any>): Observable<ApiResponse<any>> { return this.http.put<ApiResponse<any>>(`${this.API}/${id}`, data); }
  delete(id: string): Observable<ApiResponse<any>> { return this.http.delete<ApiResponse<any>>(`${this.API}/${id}`); }
  getStats(): Observable<ApiResponse<any>> { return this.http.get<ApiResponse<any>>(`${this.API}/stats`); }

  review(id:string,action:string,rn?:string,rr?:string){return this.http.patch<ApiResponse<any>>(`${this.API}/${id}/review`,{action,reviewNotes:rn,rejectionReason:rr});}
  convertToPolicy(id:string){return this.http.post<ApiResponse<any>>(`${this.API}/${id}/convert`,{});}
}

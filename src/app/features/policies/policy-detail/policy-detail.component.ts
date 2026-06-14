import { Component, OnInit, Input, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { PolicyService } from '../../../services/policy.service';
import { ToastService } from '../../../services/toast.service';
@Component({ selector:'app-policy-detail', standalone:true, imports:[RouterLink], template:`
<div class="fade-in max-w-5xl space-y-4">
  @if(loading()){<div class="bg-white rounded-2xl border border-slate-100 p-12 text-center"><svg class="animate-spin h-8 w-8 text-blue-500 mx-auto" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg><p class="text-slate-400 text-sm mt-3">Loading policy...</p></div>}
  @else if(pol()){
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
      <div class="flex items-start gap-3">
        <a routerLink="/policies" class="p-2 hover:bg-slate-200 rounded-xl transition-colors mt-0.5"><svg class="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg></a>
        <div>
          <div class="flex items-center gap-3 flex-wrap">
            <h1 class="text-xl font-bold text-slate-900 font-mono">{{ pol()!.policyNumber }}</h1>
            <span [class]="badge(pol()!.status)">{{ pol()!.status }}</span>
          </div>
          <p class="text-slate-500 text-sm mt-0.5">{{ pol()!.holderName }} · {{ pol()!.policyType }}</p>
          @if(pol()!.proposalRef){<p class="text-xs text-cyan-600 mt-0.5">From proposal: <span class="font-mono font-semibold">{{ pol()!.proposalRef!.proposalNumber }}</span></p>}
        </div>
      </div>
      <div class="flex items-center gap-2">
        <a [routerLink]="['/policies',id,'edit']" class="inline-flex items-center gap-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 px-3 py-2 rounded-xl text-xs font-semibold transition-colors">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>Edit
        </a>
        <button (click)="showDel.set(true)" class="inline-flex items-center gap-1.5 border border-red-200 text-red-600 hover:bg-red-50 px-3 py-2 rounded-xl text-xs font-semibold transition-colors">Delete</button>
      </div>
    </div>

    <!-- Key Stats Row -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div class="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-center"><p class="text-xs text-blue-500 font-semibold uppercase tracking-wide mb-1">Premium</p><p class="text-lg font-bold text-blue-700">{{ fmtCurr(pol()!.premiumAmount) }}</p><p class="text-[10px] text-blue-400 mt-0.5">{{ pol()!.paymentFrequency }}</p></div>
      <div class="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center"><p class="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Coverage</p><p class="text-lg font-bold text-slate-700">{{ fmtCurr(pol()!.coverageAmount) }}</p></div>
      <div class="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center"><p class="text-xs text-emerald-500 font-semibold uppercase tracking-wide mb-1">Start Date</p><p class="text-sm font-bold text-emerald-700">{{ fmtDate(pol()!.startDate) }}</p></div>
      <div [class]="isExpiring()?'bg-red-50 border-red-100':'bg-slate-50 border-slate-100'" class="border rounded-2xl p-4 text-center">
        <p [class]="isExpiring()?'text-red-500':'text-slate-500'" class="text-xs font-semibold uppercase tracking-wide mb-1">End Date</p>
        <p [class]="isExpiring()?'text-red-700':'text-slate-700'" class="text-sm font-bold">{{ fmtDate(pol()!.endDate) }}</p>
        @if(isExpiring()){<p class="text-[10px] text-red-400 mt-0.5 font-semibold">⚠ Expiring soon</p>}
      </div>
    </div>

    <!-- Details Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2 space-y-4">
        <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
          <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Policyholder Information</h3>
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><dt class="text-xs text-slate-400 mb-0.5">Full Name</dt><dd class="text-sm font-semibold text-slate-800">{{ pol()!.holderName }}</dd></div>
            <div><dt class="text-xs text-slate-400 mb-0.5">Email</dt><dd class="text-sm text-slate-700">{{ pol()!.email }}</dd></div>
            <div><dt class="text-xs text-slate-400 mb-0.5">Phone</dt><dd class="text-sm text-slate-700">{{ pol()!.phone }}</dd></div>
            <div><dt class="text-xs text-slate-400 mb-0.5">Date of Birth</dt><dd class="text-sm text-slate-700">{{ fmtDate(pol()!.dob) }}</dd></div>
            @if(pol()!.gender){<div><dt class="text-xs text-slate-400 mb-0.5">Gender</dt><dd class="text-sm text-slate-700">{{ pol()!.gender }}</dd></div>}
            @if(pol()!.occupation){<div><dt class="text-xs text-slate-400 mb-0.5">Occupation</dt><dd class="text-sm text-slate-700">{{ pol()!.occupation }}</dd></div>}
            @if(pol()!.annualIncome){<div><dt class="text-xs text-slate-400 mb-0.5">Annual Income</dt><dd class="text-sm font-semibold text-slate-800">{{ fmtCurr(pol()!.annualIncome!) }}</dd></div>}
          </dl>
        @if(pol()!.address?.city||pol()!.address?.street){
  <div class="mt-4 pt-4 border-t border-slate-100">
    <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
      Address
    </h4>
    <p class="text-sm text-slate-700">
      {{ formatAddress(pol()!.address) }}
    </p>
  </div>
}
        </div>
        @if(pol()!.nomineeName){
          <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Nominee Information</h3>
            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><dt class="text-xs text-slate-400 mb-0.5">Nominee Name</dt><dd class="text-sm font-semibold text-slate-800">{{ pol()!.nomineeName }}</dd></div>
              @if(pol()!.nomineeRelationship){<div><dt class="text-xs text-slate-400 mb-0.5">Relationship</dt><dd class="text-sm text-slate-700">{{ pol()!.nomineeRelationship }}</dd></div>}
              @if(pol()!.nomineePhone){<div><dt class="text-xs text-slate-400 mb-0.5">Phone</dt><dd class="text-sm text-slate-700">{{ pol()!.nomineePhone }}</dd></div>}
              @if(pol()!.nomineeDob){<div><dt class="text-xs text-slate-400 mb-0.5">Date of Birth</dt><dd class="text-sm text-slate-700">{{ fmtDate(pol()!.nomineeDob!) }}</dd></div>}
            </dl>
          </div>
        }
        @if(pol()!.medicalHistory||pol()!.agentNotes||pol()!.internalNotes){
          <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Notes & History</h3>
            @if(pol()!.medicalHistory){<div class="mb-3"><p class="text-xs text-slate-400 mb-1">Medical History</p><p class="text-sm text-slate-700 bg-slate-50 rounded-xl p-3">{{ pol()!.medicalHistory }}</p></div>}
            @if(pol()!.agentNotes){<div class="mb-3"><p class="text-xs text-slate-400 mb-1">Agent Notes</p><p class="text-sm text-slate-700 bg-blue-50 rounded-xl p-3">{{ pol()!.agentNotes }}</p></div>}
            @if(pol()!.internalNotes){<div><p class="text-xs text-slate-400 mb-1">Internal Notes</p><p class="text-sm text-slate-700 bg-amber-50 rounded-xl p-3 border border-amber-200">{{ pol()!.internalNotes }}</p></div>}
          </div>
        }
      </div>
      <!-- Timeline -->
      <div class="space-y-4">
        <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
          <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Quick Status Change</h3>
          <div class="space-y-2">
            @for(s of ['Active','Pending','Expired','Cancelled'];track s){
              <button (click)="changeStatus(s)" [disabled]="pol()!.status===s||updating()" [class]="pol()!.status===s?'w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold bg-blue-100 text-blue-700 border border-blue-300 cursor-default':'w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors'">
                {{ pol()!.status===s?'✓ ':'' }}{{ s }}
              </button>
            }
          </div>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
          <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-5">Stage History</h3>
          <div class="relative">
            @if(pol()!.stageHistory?.length){
              <div class="absolute left-3.5 top-4 bottom-4 w-px bg-slate-200"></div>
              @for(s of pol()!.stageHistory; track s.changedAt; let last=$last){
                <div class="relative flex items-start gap-3 pb-5">
                  <div [class]="last?'w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 z-10 ring-2 ring-white':'w-7 h-7 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center flex-shrink-0 z-10'">
                    @if(last){<svg class="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>}
                    @else{<div class="w-2 h-2 bg-slate-300 rounded-full"></div>}
                  </div>
                  <div class="flex-1 pt-0.5"><p class="text-xs font-bold text-slate-800">{{ s.status }}</p>@if(s.note){<p class="text-xs text-slate-500 mt-0.5">{{ s.note }}</p>}<p class="text-[10px] text-slate-400 mt-1">{{ fmtDate(s.changedAt) }}</p></div>
                </div>
              }
            } @else { <p class="text-xs text-slate-400 text-center py-4">No history</p> }
          </div>
        </div>
      </div>
    </div>
  }
  @if(showDel()){
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 slide-up">
        <h3 class="font-bold text-slate-900 mb-2">Delete Policy?</h3>
        <p class="text-sm text-slate-500 mb-5">Permanently delete <strong>{{ pol()?.policyNumber }}</strong>?</p>
        <div class="flex gap-2.5"><button (click)="showDel.set(false)" class="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button><button (click)="doDelete()" [disabled]="deleting()" class="flex-1 bg-red-600 text-white py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60">{{ deleting()?'Deleting...':'Delete' }}</button></div>
      </div>
    </div>
  }
</div>` })
export class PolicyDetailComponent implements OnInit {
  @Input() id!: string;
  private ps=inject(PolicyService); private router=inject(Router); private toast=inject(ToastService);
  pol=signal<any>(null); loading=signal(true); showDel=signal(false); deleting=signal(false); updating=signal(false);
  ngOnInit(){this.load();}
  private load(){this.ps.getOne(this.id).subscribe({next:r=>{if(r.success&&r.data)this.pol.set((r.data as any).policy);this.loading.set(false);},error:()=>this.loading.set(false)});}
  changeStatus(s:string){this.updating.set(true);this.ps.updateStatus(this.id,s).subscribe({next:r=>{if(r.success&&r.data)this.pol.set((r.data as any).policy);this.toast.success('Status updated to '+s);this.updating.set(false);},error:e=>{this.toast.error(e.error?.message||'Update failed');this.updating.set(false);}});}
  doDelete(){this.deleting.set(true);this.ps.delete(this.id).subscribe({next:()=>{this.toast.success('Policy deleted');this.router.navigate(['/policies']);},error:e=>{this.toast.error(e.error?.message||'Delete failed');this.deleting.set(false);}});}
  isExpiring(){const d=this.pol()?.endDate;if(!d)return false;return(new Date(d).getTime()-Date.now())<30*24*60*60*1000&&new Date(d).getTime()>Date.now();}
  fmtDate(d:string){try{return d?new Date(d).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}):'—'}catch{return'—';}}
  fmtCurr(n:number){return'₹'+(n??0).toLocaleString('en-IN');}
  badge(s:string){const m:Record<string,string>={Active:'bg-emerald-50 text-emerald-700 border-emerald-200',Pending:'bg-amber-50 text-amber-700 border-amber-200',Expired:'bg-red-50 text-red-600 border-red-200',Cancelled:'bg-slate-100 text-slate-600 border-slate-200'};return'inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold border '+(m[s]??'bg-slate-100 text-slate-600 border-slate-200');}
  formatAddress(address: any): string {
  if (!address) return '—';

  return [
    address?.street,
    address?.city,
    address?.state,
    address?.pinCode
  ]
    .filter(item => !!item)
    .join(', ');
}

}

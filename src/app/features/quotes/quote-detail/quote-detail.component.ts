import { Component, OnInit, Input, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { QuoteService } from '../../../services/quote.service';
import { ToastService } from '../../../services/toast.service';
@Component({ selector:'app-quote-detail', standalone:true, imports:[RouterLink], template:`
<div class="fade-in max-w-5xl space-y-4">
  @if(loading()){<div class="bg-white rounded-2xl border border-slate-100 p-12 text-center"><svg class="animate-spin h-8 w-8 text-violet-500 mx-auto" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg><p class="text-slate-400 text-sm mt-3">Loading quote...</p></div>}
  @else if(q()){
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
      <div class="flex items-start gap-3">
        <a routerLink="/quotes" class="p-2 hover:bg-slate-200 rounded-xl transition-colors mt-0.5"><svg class="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg></a>
        <div>
          <div class="flex items-center gap-3 flex-wrap"><h1 class="text-xl font-bold text-slate-900 font-mono">{{ q()!.quoteNumber }}</h1><span [class]="badge(q()!.status)">{{ q()!.status }}</span></div>
          <p class="text-slate-500 text-sm mt-0.5">{{ q()!.holderName }} · {{ q()!.policyType }}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        @if(q()!.status==='Accepted'&&!q()!.convertedToProposalId){
          <button (click)="convert()" [disabled]="converting()" class="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl text-xs font-semibold transition-colors shadow-md shadow-emerald-200 disabled:opacity-60">
            @if(converting()){<svg class="animate-spin h-3.5 w-3.5" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
            Convert to Proposal →
          </button>
        }
        <a [routerLink]="['/quotes',id,'edit']" class="inline-flex items-center gap-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 px-3 py-2 rounded-xl text-xs font-semibold transition-colors">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>Edit
        </a>
        <button (click)="showDel.set(true)" class="inline-flex items-center gap-1.5 border border-red-200 text-red-600 hover:bg-red-50 px-3 py-2 rounded-xl text-xs font-semibold transition-colors">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>Delete
        </button>
      </div>
    </div>
    <!-- Key Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div class="bg-violet-50 border border-violet-100 rounded-2xl p-4 text-center"><p class="text-xs text-violet-500 font-semibold uppercase tracking-wide mb-1">Coverage</p><p class="text-lg font-bold text-violet-700">{{ fmtCurr(q()!.coverageAmount) }}</p></div>
      <div class="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-center"><p class="text-xs text-blue-500 font-semibold uppercase tracking-wide mb-1">Est. Premium</p><p class="text-lg font-bold text-blue-700">{{ fmtCurr(q()!.estimatedPremium) }}</p></div>
      <div class="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center"><p class="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Frequency</p><p class="text-lg font-bold text-slate-700">{{ q()!.paymentFrequency }}</p></div>
      <div class="bg-amber-50 border border-amber-100 rounded-2xl p-4 text-center"><p class="text-xs text-amber-500 font-semibold uppercase tracking-wide mb-1">Expires</p><p class="text-sm font-bold text-amber-700">{{ fmtDate(q()!.expiryDate||'') }}</p></div>
    </div>
    <!-- Details + Timeline -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2 space-y-4">
        <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
          <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Personal Information</h3>
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">Holder Name</dt><dd class="text-sm font-semibold text-slate-800">{{ q()!.holderName }}</dd></div>
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">Email</dt><dd class="text-sm text-slate-700">{{ q()!.email }}</dd></div>
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">Phone</dt><dd class="text-sm text-slate-700">{{ q()!.phone }}</dd></div>
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">Date of Birth</dt><dd class="text-sm text-slate-700">{{ fmtDate(q()!.dob) }}</dd></div>
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">Gender</dt><dd class="text-sm text-slate-700">{{ q()!.gender }}</dd></div>
            @if(q()!.occupation){<div><dt class="text-xs text-slate-400 font-medium mb-0.5">Occupation</dt><dd class="text-sm text-slate-700">{{ q()!.occupation }}</dd></div>}
          </dl>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
          <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Policy Information</h3>
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">Policy Type</dt><dd class="text-sm font-semibold text-slate-800">{{ q()!.policyType }}</dd></div>
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">Status</dt><dd><span [class]="badge(q()!.status)">{{ q()!.status }}</span></dd></div>
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">Coverage Amount</dt><dd class="text-sm font-bold text-slate-800">{{ fmtCurr(q()!.coverageAmount) }}</dd></div>
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">Est. Premium</dt><dd class="text-sm font-bold text-violet-700">{{ fmtCurr(q()!.estimatedPremium) }}</dd></div>
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">Start Date</dt><dd class="text-sm text-slate-700">{{ fmtDate(q()!.startDate) }}</dd></div>
            <div><dt class="text-xs text-slate-400 font-medium mb-0.5">End Date</dt><dd class="text-sm text-slate-700">{{ fmtDate(q()!.endDate) }}</dd></div>
          </dl>
          @if(q()!.notes){<div class="mt-4 pt-4 border-t border-slate-100"><dt class="text-xs text-slate-400 font-medium mb-1">Notes</dt><p class="text-sm text-slate-600">{{ q()!.notes }}</p></div>}
        </div>
      </div>
      <!-- Stage Timeline -->
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-5">Stage History</h3>
        <div class="relative">
          @if(q()!.stageHistory?.length){
            <div class="absolute left-3.5 top-4 bottom-4 w-px bg-slate-200"></div>
            @for(s of q()!.stageHistory; track s.changedAt; let last=$last){
              <div class="relative flex items-start gap-3 pb-5">
                <div [class]="last?'w-7 h-7 rounded-full bg-violet-500 flex items-center justify-center flex-shrink-0 z-10 ring-2 ring-white':'w-7 h-7 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center flex-shrink-0 z-10'">
                  @if(last){<svg class="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>}
                  @else{<div class="w-2 h-2 bg-slate-300 rounded-full"></div>}
                </div>
                <div class="flex-1 pt-0.5">
                  <p class="text-xs font-bold text-slate-800">{{ s.status }}</p>
                  @if(s.note){<p class="text-xs text-slate-500 mt-0.5">{{ s.note }}</p>}
                  <p class="text-[10px] text-slate-400 mt-1">{{ fmtDate(s.changedAt) }}</p>
                </div>
              </div>
            }
          } @else {
            <p class="text-xs text-slate-400 text-center py-4">No stage history</p>
          }
        </div>
      </div>
    </div>
  }
  @if(showDel()){
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 slide-up">
        <h3 class="font-bold text-slate-900 mb-2">Delete Quote?</h3>
        <p class="text-sm text-slate-500 mb-5">Permanently delete <strong>{{ q()?.quoteNumber }}</strong>? This cannot be undone.</p>
        <div class="flex gap-2.5"><button (click)="showDel.set(false)" class="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button><button (click)="doDelete()" [disabled]="deleting()" class="flex-1 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60">{{ deleting()?'Deleting...':'Delete' }}</button></div>
      </div>
    </div>
  }
</div>` })
export class QuoteDetailComponent implements OnInit {
  @Input() id!: string;
  private qs=inject(QuoteService); private router=inject(Router); private toast=inject(ToastService);
  q=signal<any>(null); loading=signal(true); showDel=signal(false); deleting=signal(false); converting=signal(false);
  ngOnInit(){this.qs.getOne(this.id).subscribe({next:r=>{if(r.success&&r.data)this.q.set((r.data as any).quote);this.loading.set(false);},error:()=>this.loading.set(false)});}
  convert(){this.converting.set(true);this.qs.convert(this.id).subscribe({next:r=>{if(r.success){this.toast.success('Converted to proposal!');this.router.navigate(['/proposals']);}},error:e=>{this.toast.error(e.error?.message||'Conversion failed');this.converting.set(false);}});}
  doDelete(){this.deleting.set(true);this.qs.delete(this.id).subscribe({next:()=>{this.toast.success('Quote deleted');this.router.navigate(['/quotes']);},error:e=>{this.toast.error(e.error?.message||'Delete failed');this.deleting.set(false);}});}
  fmtDate(d:string){try{return d?new Date(d).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}):'—'}catch{return'—';}}
  fmtCurr(n:number){return'₹'+(n??0).toLocaleString('en-IN');}
  badge(s:string){const m:Record<string,string>={Draft:'bg-slate-100 text-slate-600 border-slate-200',Sent:'bg-blue-50 text-blue-700 border-blue-200',Accepted:'bg-teal-50 text-teal-700 border-teal-200',Rejected:'bg-red-50 text-red-600 border-red-200',Expired:'bg-orange-50 text-orange-700 border-orange-200',Converted:'bg-emerald-50 text-emerald-700 border-emerald-200'};return 'inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold border '+(m[s]??'bg-slate-100 text-slate-600 border-slate-200');}
}

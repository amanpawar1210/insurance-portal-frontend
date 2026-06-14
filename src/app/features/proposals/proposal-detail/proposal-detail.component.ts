import { Component, OnInit, Input, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProposalService } from '../../../services/proposal.service';
import { ToastService } from '../../../services/toast.service';
@Component({ selector:'app-proposal-detail', standalone:true, imports:[RouterLink,FormsModule], template:`
<div class="fade-in max-w-5xl space-y-4">
  @if(loading()){<div class="bg-white rounded-2xl border border-slate-100 p-12 text-center"><svg class="animate-spin h-8 w-8 text-cyan-500 mx-auto" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg><p class="text-slate-400 text-sm mt-3">Loading proposal...</p></div>}
  @else if(p()){
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
      <div class="flex items-start gap-3">
        <a routerLink="/proposals" class="p-2 hover:bg-slate-200 rounded-xl transition-colors mt-0.5"><svg class="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg></a>
        <div>
          <div class="flex items-center gap-3 flex-wrap"><h1 class="text-xl font-bold text-slate-900 font-mono">{{ p()!.proposalNumber }}</h1><span [class]="badge(p()!.status)">{{ p()!.status }}</span></div>
          <p class="text-slate-500 text-sm mt-0.5">{{ p()!.holderName }} · {{ p()!.policyType }}</p>
          @if(p()!.quoteId){<p class="text-xs text-violet-600 mt-0.5">From quote: <span class="font-mono font-semibold">{{ p()!.quoteId!.quoteNumber }}</span></p>}
        </div>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        @if(p()!.status==='Approved'&&!p()!.convertedToPolicyId){
          <button (click)="convertToPolicy()" [disabled]="converting()" class="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl text-xs font-semibold shadow-md shadow-emerald-200 disabled:opacity-60 transition-colors">
            @if(converting()){<svg class="animate-spin h-3.5 w-3.5" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
            Convert to Policy →
          </button>
        }
        <a [routerLink]="['/proposals',id,'edit']" class="inline-flex items-center gap-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 px-3 py-2 rounded-xl text-xs font-semibold transition-colors">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>Edit
        </a>
        <button (click)="showDel.set(true)" class="inline-flex items-center gap-1.5 border border-red-200 text-red-600 hover:bg-red-50 px-3 py-2 rounded-xl text-xs font-semibold transition-colors">Delete</button>
      </div>
    </div>

    <!-- Workflow Status Bar -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-4">
      <div class="flex items-center gap-1">
        @for(stage of workflow; track stage; let i=$index){
          <div class="flex items-center gap-1 flex-1">
            <div [class]="stageClass(stage)" class="flex-1 px-2 py-2 rounded-lg text-center text-[10px] font-bold transition-all">{{ stage }}</div>
            @if(i < workflow.length-1){<div class="text-slate-300 text-xs flex-shrink-0">›</div>}
          </div>
        }
      </div>
    </div>

    <!-- Review Panel (for Submitted/Under Review) -->
    @if(p()!.status==='Submitted'||p()!.status==='Under Review'){
      <div class="bg-amber-50 border border-amber-200 rounded-2xl p-5">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center"><svg class="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg></div>
          <div><h3 class="text-sm font-bold text-amber-900">Review Panel</h3><p class="text-xs text-amber-700">Take action on this proposal</p></div>
        </div>
        <textarea [(ngModel)]="reviewNotes" rows="3" placeholder="Add review notes, feedback, or rejection reason..." class="w-full px-3.5 py-2.5 border border-amber-300 bg-white rounded-xl text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 transition-all resize-none mb-3"></textarea>
        <div class="flex items-center gap-2 flex-wrap">
          @if(p()!.status==='Submitted'){
            <button (click)="review('review')" [disabled]="reviewing()" class="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors disabled:opacity-60">Mark Under Review</button>
          }
          <button (click)="review('approve')" [disabled]="reviewing()" class="inline-flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors disabled:opacity-60">✓ Approve</button>
          <button (click)="review('reject')" [disabled]="reviewing()" class="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors disabled:opacity-60">✕ Reject</button>
        </div>
      </div>
    }

    <!-- Submit Button (Draft status) -->
    @if(p()!.status==='Draft'){
      <div class="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex items-center justify-between">
        <div><h3 class="text-sm font-bold text-blue-900">Ready to Submit?</h3><p class="text-xs text-blue-600">Submit this proposal for underwriting review.</p></div>
        <button (click)="review('submit')" [disabled]="reviewing()" class="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors disabled:opacity-60">Submit for Review →</button>
      </div>
    }

    <!-- Converted Banner -->
    @if(p()!.status==='Converted to Policy'&&p()!.convertedToPolicyId){
      <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
        <div class="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center"><svg class="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
        <div class="flex-1"><p class="text-sm font-bold text-emerald-800">Converted to Policy</p><p class="text-xs text-emerald-600">This proposal has been converted to an active policy.</p></div>
        <a routerLink="/policies" class="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-700 transition-colors">View Policies →</a>
      </div>
    }

    <!-- Key Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div class="bg-cyan-50 border border-cyan-100 rounded-2xl p-4 text-center"><p class="text-xs text-cyan-500 font-semibold uppercase tracking-wide mb-1">Coverage</p><p class="text-lg font-bold text-cyan-700">{{ fmtCurr(p()!.coverageAmount) }}</p></div>
      <div class="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-center"><p class="text-xs text-blue-500 font-semibold uppercase tracking-wide mb-1">Premium</p><p class="text-lg font-bold text-blue-700">{{ fmtCurr(p()!.premiumAmount) }}</p></div>
      <div class="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center"><p class="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Frequency</p><p class="text-sm font-bold text-slate-700">{{ p()!.paymentFrequency }}</p></div>
      <div class="bg-violet-50 border border-violet-100 rounded-2xl p-4 text-center"><p class="text-xs text-violet-500 font-semibold uppercase tracking-wide mb-1">Type</p><p class="text-xs font-bold text-violet-700">{{ p()!.policyType }}</p></div>
    </div>

    <!-- Main Content -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2 space-y-4">
        <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
          <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Personal Information</h3>
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><dt class="text-xs text-slate-400 mb-0.5">Holder Name</dt><dd class="text-sm font-semibold text-slate-800">{{ p()!.holderName }}</dd></div>
            <div><dt class="text-xs text-slate-400 mb-0.5">Email</dt><dd class="text-sm text-slate-700">{{ p()!.email }}</dd></div>
            <div><dt class="text-xs text-slate-400 mb-0.5">Phone</dt><dd class="text-sm text-slate-700">{{ p()!.phone }}</dd></div>
            <div><dt class="text-xs text-slate-400 mb-0.5">Date of Birth</dt><dd class="text-sm text-slate-700">{{ fmtDate(p()!.dob) }}</dd></div>
            <div><dt class="text-xs text-slate-400 mb-0.5">Gender</dt><dd class="text-sm text-slate-700">{{ p()!.gender }}</dd></div>
            @if(p()!.occupation){<div><dt class="text-xs text-slate-400 mb-0.5">Occupation</dt><dd class="text-sm text-slate-700">{{ p()!.occupation }}</dd></div>}
            @if(p()!.annualIncome){<div><dt class="text-xs text-slate-400 mb-0.5">Annual Income</dt><dd class="text-sm font-semibold text-slate-800">{{ fmtCurr(p()!.annualIncome!) }}</dd></div>}
          </dl>
       @if(p()!.address?.city||p()!.address?.street){
  <div class="mt-4 pt-4 border-t border-slate-100">
    <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Address</h4>
    <p class="text-sm text-slate-700">
      {{ formatAddress(p()!.address) }}
    </p>
  </div>
}
        </div>
        @if(p()!.nomineeName){
          <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Nominee Information</h3>
            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><dt class="text-xs text-slate-400 mb-0.5">Nominee Name</dt><dd class="text-sm font-semibold text-slate-800">{{ p()!.nomineeName }}</dd></div>
              @if(p()!.nomineeRelationship){<div><dt class="text-xs text-slate-400 mb-0.5">Relationship</dt><dd class="text-sm text-slate-700">{{ p()!.nomineeRelationship }}</dd></div>}
              @if(p()!.nomineePhone){<div><dt class="text-xs text-slate-400 mb-0.5">Phone</dt><dd class="text-sm text-slate-700">{{ p()!.nomineePhone }}</dd></div>}
              @if(p()!.nomineeDob){<div><dt class="text-xs text-slate-400 mb-0.5">Date of Birth</dt><dd class="text-sm text-slate-700">{{ fmtDate(p()!.nomineeDob!) }}</dd></div>}
            </dl>
          </div>
        }
        @if(p()!.medicalHistory||p()!.agentNotes||p()!.reviewNotes||p()!.rejectionReason){
          <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Notes & Review</h3>
            @if(p()!.medicalHistory){<div class="mb-3"><dt class="text-xs text-slate-400 mb-1">Medical History</dt><p class="text-sm text-slate-700 bg-slate-50 rounded-xl p-3">{{ p()!.medicalHistory }}</p></div>}
            @if(p()!.agentNotes){<div class="mb-3"><dt class="text-xs text-slate-400 mb-1">Agent Notes</dt><p class="text-sm text-slate-700 bg-slate-50 rounded-xl p-3">{{ p()!.agentNotes }}</p></div>}
            @if(p()!.reviewNotes){<div class="mb-3"><dt class="text-xs text-slate-400 mb-1">Review Notes</dt><p class="text-sm text-green-700 bg-green-50 rounded-xl p-3 border border-green-200">{{ p()!.reviewNotes }}</p></div>}
            @if(p()!.rejectionReason){<div><dt class="text-xs text-slate-400 mb-1">Rejection Reason</dt><p class="text-sm text-red-700 bg-red-50 rounded-xl p-3 border border-red-200">{{ p()!.rejectionReason }}</p></div>}
          </div>
        }
      </div>
      <!-- Timeline -->
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-5">Stage Timeline</h3>
        <div class="relative">
          @if(p()!.stageHistory?.length){
            <div class="absolute left-3.5 top-4 bottom-4 w-px bg-slate-200"></div>
            @for(s of p()!.stageHistory; track s.changedAt; let last=$last){
              <div class="relative flex items-start gap-3 pb-5">
                <div [class]="last?'w-7 h-7 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0 z-10 ring-2 ring-white':'w-7 h-7 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center flex-shrink-0 z-10'">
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
  }
  @if(showDel()){
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 slide-up">
        <h3 class="font-bold text-slate-900 mb-2">Delete Proposal?</h3>
        <p class="text-sm text-slate-500 mb-5">Permanently delete <strong>{{ p()?.proposalNumber }}</strong>?</p>
        <div class="flex gap-2.5"><button (click)="showDel.set(false)" class="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button><button (click)="doDelete()" [disabled]="deleting()" class="flex-1 bg-red-600 text-white py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60">{{ deleting()?'Deleting...':'Delete' }}</button></div>
      </div>
    </div>
  }
</div>` })
export class ProposalDetailComponent implements OnInit {
  @Input() id!: string;
  private ps=inject(ProposalService); private router=inject(Router); private toast=inject(ToastService);
  p=signal<any>(null); loading=signal(true); showDel=signal(false); deleting=signal(false);
  reviewing=signal(false); converting=signal(false);
  reviewNotes='';
  workflow=['Draft','Submitted','Under Review','Approved','Converted to Policy'];
  ngOnInit(){this.load();}
  private load(){this.ps.getOne(this.id).subscribe({next:r=>{if(r.success&&r.data)this.p.set((r.data as any).proposal);this.loading.set(false);},error:()=>this.loading.set(false)});}
  review(action:string){this.reviewing.set(true);const rr=action==='reject'?this.reviewNotes:undefined;const rn=action==='approve'?this.reviewNotes:undefined;this.ps.review(this.id,action,rn,rr).subscribe({next:r=>{if(r.success&&r.data){this.p.set((r.data as any).proposal);this.toast.success('Status updated');this.reviewNotes='';}this.reviewing.set(false);},error:e=>{this.toast.error(e.error?.message||'Action failed');this.reviewing.set(false);}});}
  convertToPolicy(){this.converting.set(true);this.ps.convertToPolicy(this.id).subscribe({next:r=>{if(r.success){this.toast.success('Converted to policy!');this.router.navigate(['/policies']);}},error:e=>{this.toast.error(e.error?.message||'Conversion failed');this.converting.set(false);}});}
  doDelete(){this.deleting.set(true);this.ps.delete(this.id).subscribe({next:()=>{this.toast.success('Proposal deleted');this.router.navigate(['/proposals']);},error:e=>{this.toast.error(e.error?.message||'Delete failed');this.deleting.set(false);}});}
  fmtDate(d:string){try{return d?new Date(d).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}):'—'}catch{return'—';}}
  fmtCurr(n:number){return'₹'+(n??0).toLocaleString('en-IN');}
  badge(s:string){const m:Record<string,string>={Draft:'bg-slate-100 text-slate-600 border-slate-200',Submitted:'bg-blue-50 text-blue-700 border-blue-200','Under Review':'bg-amber-50 text-amber-700 border-amber-200',Approved:'bg-green-50 text-green-700 border-green-200',Rejected:'bg-red-50 text-red-600 border-red-200','Converted to Policy':'bg-emerald-50 text-emerald-700 border-emerald-200'};return 'inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold border '+(m[s]??'bg-slate-100 text-slate-600 border-slate-200');}
  stageClass(stage:string){const cur=this.p()?.status;if(cur===stage)return 'bg-cyan-600 text-white';const idx=this.workflow.indexOf(stage);const curIdx=this.workflow.indexOf(cur);if(idx<curIdx)return 'bg-emerald-50 text-emerald-700 border border-emerald-200';return 'bg-slate-50 text-slate-400 border border-slate-200';}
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

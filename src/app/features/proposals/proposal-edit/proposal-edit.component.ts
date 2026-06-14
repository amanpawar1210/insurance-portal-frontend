import { Component, OnInit, Input, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProposalService } from '../../../services/proposal.service';
import { ToastService } from '../../../services/toast.service';
@Component({ selector:'app-proposal-edit', standalone:true, imports:[ReactiveFormsModule,RouterLink], template:`
<div class="fade-in max-w-4xl space-y-5">
  <div class="flex items-center gap-3">
    <a routerLink="/proposals" class="p-2 hover:bg-slate-200 rounded-xl transition-colors"><svg class="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg></a>
    <div><h1 class="text-xl font-bold text-slate-900">Edit Proposal</h1><p class="text-slate-500 text-sm font-mono">{{ propNum() }}</p></div>
  </div>
  @if(pLoading()){<div class="bg-white rounded-2xl border border-slate-100 p-12 text-center"><svg class="animate-spin h-8 w-8 text-cyan-500 mx-auto" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg><p class="text-slate-400 text-sm mt-3">Loading proposal...</p></div>}
  @else {
    <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-5">
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <h3 class="text-sm font-bold text-slate-800 mb-4 pb-3 border-b border-slate-100">Personal Information</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label class="lbl">Holder Name *</label><input type="text" formControlName="holderName" [class]="ic('holderName')"/>@if(inv('holderName')){<p class="err">{{err('holderName')}}</p>}</div>
          <div><label class="lbl">Email *</label><input type="email" formControlName="email" [class]="ic('email')"/>@if(inv('email')){<p class="err">{{err('email')}}</p>}</div>
          <div><label class="lbl">Phone *</label><input type="tel" formControlName="phone" [class]="ic('phone')"/>@if(inv('phone')){<p class="err">{{err('phone')}}</p>}</div>
          <div><label class="lbl">Date of Birth *</label><input type="date" formControlName="dob" [class]="ic('dob')"/></div>
          <div><label class="lbl">Gender *</label><select formControlName="gender" [class]="ic('gender')"><option>Male</option><option>Female</option><option>Other</option></select></div>
          <div><label class="lbl">Occupation</label><input type="text" formControlName="occupation" [class]="ic('occupation')"/></div>
          <div><label class="lbl">Annual Income (₹)</label><input type="number" formControlName="annualIncome" min="0" [class]="ic('annualIncome')"/></div>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <h3 class="text-sm font-bold text-slate-800 mb-4 pb-3 border-b border-slate-100">Address</h3>
        <div formGroupName="address" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="md:col-span-2"><label class="lbl">Street Address</label><input type="text" formControlName="street" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"/></div>
          <div><label class="lbl">City</label><input type="text" formControlName="city" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"/></div>
          <div><label class="lbl">State</label><input type="text" formControlName="state" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"/></div>
          <div><label class="lbl">PIN Code</label><input type="text" formControlName="pinCode" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"/></div>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <h3 class="text-sm font-bold text-slate-800 mb-4 pb-3 border-b border-slate-100">Policy Details</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label class="lbl">Policy Type *</label><select formControlName="policyType" [class]="ic('policyType')"><option>Travel Insurance</option><option>Health Insurance</option><option>Motor Insurance</option><option>Home Insurance</option><option>Life Insurance</option><option>Business Insurance</option></select></div>
          <div><label class="lbl">Status</label><select formControlName="status" [class]="ic('status')"><option>Draft</option><option>Submitted</option><option>Under Review</option><option>Approved</option><option>Rejected</option></select></div>
          <div><label class="lbl">Payment Frequency</label><select formControlName="paymentFrequency" [class]="ic('paymentFrequency')"><option>Monthly</option><option>Quarterly</option><option>Semi-Annual</option><option>Annual</option></select></div>
          <div><label class="lbl">Coverage Amount (₹) *</label><input type="number" formControlName="coverageAmount" min="0" [class]="ic('coverageAmount')"/>@if(inv('coverageAmount')){<p class="err">{{err('coverageAmount')}}</p>}</div>
          <div><label class="lbl">Premium Amount (₹) *</label><input type="number" formControlName="premiumAmount" min="0" [class]="ic('premiumAmount')"/>@if(inv('premiumAmount')){<p class="err">{{err('premiumAmount')}}</p>}</div>
          <div><label class="lbl">Start Date *</label><input type="date" formControlName="startDate" [class]="ic('startDate')"/></div>
          <div><label class="lbl">End Date *</label><input type="date" formControlName="endDate" [class]="ic('endDate')"/></div>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <h3 class="text-sm font-bold text-slate-800 mb-4 pb-3 border-b border-slate-100">Nominee Information</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label class="lbl">Nominee Name</label><input type="text" formControlName="nomineeName" [class]="ic('nomineeName')"/></div>
          <div><label class="lbl">Relationship</label><select formControlName="nomineeRelationship" [class]="ic('nomineeRelationship')"><option value="">Select</option><option>Spouse</option><option>Child</option><option>Parent</option><option>Sibling</option><option>Other</option></select></div>
          <div><label class="lbl">Nominee Phone</label><input type="tel" formControlName="nomineePhone" [class]="ic('nomineePhone')"/></div>
          <div><label class="lbl">Nominee DOB</label><input type="date" formControlName="nomineeDob" [class]="ic('nomineeDob')"/></div>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
        <h3 class="text-sm font-bold text-slate-800 mb-4">Medical & Notes</h3>
        <div class="space-y-4">
          <div><label class="lbl">Medical History</label><textarea formControlName="medicalHistory" rows="3" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all resize-none"></textarea></div>
          <div><label class="lbl">Agent Notes</label><textarea formControlName="agentNotes" rows="2" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all resize-none"></textarea></div>
        </div>
      </div>
      @if(apiErr()){<div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">{{apiErr()}}</div>}
      <div class="flex justify-end gap-3">
        <a routerLink="/proposals" class="px-5 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">Cancel</a>
        <button type="submit" [disabled]="saving()" class="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-cyan-200 disabled:opacity-60 flex items-center gap-2 transition-colors">
          @if(saving()){<svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}Save Changes
        </button>
      </div>
    </form>
  }
</div>`, styles:[`.lbl{@apply block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide;}.err{@apply mt-1 text-xs text-red-500;}`] })
export class ProposalEditComponent implements OnInit {
  @Input() id!: string;
  private fb=inject(FormBuilder); private ps=inject(ProposalService);
  private router=inject(Router); private toast=inject(ToastService);
  pLoading=signal(true); saving=signal(false); apiErr=signal(''); propNum=signal('');
  form=this.fb.group({
    holderName:['',Validators.required], email:['',[ Validators.required,Validators.email]],
    phone:['',Validators.required], dob:['',Validators.required], gender:['',Validators.required],
    occupation:[''], annualIncome:[null as number|null],
    address: this.fb.group({ street:[''], city:[''], state:[''], pinCode:[''] }),
    policyType:['',Validators.required], paymentFrequency:['Annual'],
    coverageAmount:[null as number|null,[ Validators.required,Validators.min(0)]],
    premiumAmount:[null as number|null,[ Validators.required,Validators.min(0)]],
    startDate:['',Validators.required], endDate:['',Validators.required], status:['Draft'],
    nomineeName:[''], nomineeRelationship:[''], nomineePhone:[''], nomineeDob:[''],
    medicalHistory:[''], agentNotes:['']
  });
  toD(s:string){try{return s?new Date(s).toISOString().split('T')[0]:''}catch{return'';}}
  ngOnInit(){this.ps.getOne(this.id).subscribe({next:r=>{if(r.success&&r.data){const p=(r.data as any).proposal;this.propNum.set(p.proposalNumber);this.form.patchValue({...p,dob:this.toD(p.dob),startDate:this.toD(p.startDate),endDate:this.toD(p.endDate),nomineeDob:this.toD(p.nomineeDob)});}this.pLoading.set(false);},error:()=>this.pLoading.set(false)});}
  inv(f:string){const c=this.form.get(f);return!!(c?.invalid&&(c.dirty||c.touched));}
  err(f:string){const e=this.form.get(f)?.errors;if(!e)return'';if(e['required'])return'Required.';if(e['email'])return'Valid email.';if(e['min'])return'Min '+e['min'].min+'.';return'Invalid.';}
  ic(f:string){const b='w-full px-3.5 py-2.5 border rounded-xl text-sm outline-none transition-all ';return b+(this.inv(f)?'border-red-300 bg-red-50/50 focus:ring-2 focus:ring-red-100':'border-slate-200 bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-50');}
  submit(){if(this.form.invalid){this.form.markAllAsTouched();return;}this.saving.set(true);this.apiErr.set('');this.ps.update(this.id,this.form.value as any).subscribe({next:r=>{if(r.success){this.toast.success('Proposal updated');this.router.navigate(['/proposals',this.id]);}},error:e=>{this.apiErr.set(e.error?.message||'Update failed');this.saving.set(false);}});}
}

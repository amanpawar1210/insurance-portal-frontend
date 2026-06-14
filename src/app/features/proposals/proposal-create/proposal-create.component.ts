import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProposalService } from '../../../services/proposal.service';
import { ToastService } from '../../../services/toast.service';
@Component({ selector:'app-proposal-create', standalone:true, imports:[ReactiveFormsModule,RouterLink], template:`
<div class="fade-in max-w-4xl space-y-5">
  <div class="flex items-center gap-3">
    <a routerLink="/proposals" class="p-2 hover:bg-slate-200 rounded-xl transition-colors"><svg class="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg></a>
    <div><h1 class="text-xl font-bold text-slate-900">New Proposal</h1><p class="text-slate-500 text-sm">Create a detailed insurance proposal for a client</p></div>
  </div>
  <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-5">
    <!-- Section 1: Personal -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
      <div class="flex items-center gap-3 mb-5"><div class="w-7 h-7 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-cyan-700 text-xs font-bold">1</span></div><div><h3 class="text-sm font-bold text-slate-800">Personal Information</h3><p class="text-xs text-slate-400">Policyholder's personal details</p></div></div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label class="lbl">Holder Name *</label><input type="text" formControlName="holderName" placeholder="John Smith" [class]="ic('holderName')"/>@if(inv('holderName')){<p class="err">{{err('holderName')}}</p>}</div>
        <div><label class="lbl">Email *</label><input type="email" formControlName="email" placeholder="john@example.com" [class]="ic('email')"/>@if(inv('email')){<p class="err">{{err('email')}}</p>}</div>
        <div><label class="lbl">Phone *</label><input type="tel" formControlName="phone" placeholder="+91 98765 43210" [class]="ic('phone')"/>@if(inv('phone')){<p class="err">{{err('phone')}}</p>}</div>
        <div><label class="lbl">Date of Birth *</label><input type="date" formControlName="dob" [class]="ic('dob')"/>@if(inv('dob')){<p class="err">{{err('dob')}}</p>}</div>
        <div><label class="lbl">Gender *</label><select formControlName="gender" [class]="ic('gender')"><option value="">Select gender</option><option>Male</option><option>Female</option><option>Other</option></select>@if(inv('gender')){<p class="err">{{err('gender')}}</p>}</div>
        <div><label class="lbl">Occupation</label><input type="text" formControlName="occupation" placeholder="e.g. Software Engineer" [class]="ic('occupation')"/></div>
        <div><label class="lbl">Annual Income (₹)</label><input type="number" formControlName="annualIncome" placeholder="600000" min="0" [class]="ic('annualIncome')"/></div>
      </div>
    </div>
    <!-- Section 2: Address -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
      <div class="flex items-center gap-3 mb-5"><div class="w-7 h-7 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-cyan-700 text-xs font-bold">2</span></div><div><h3 class="text-sm font-bold text-slate-800">Address</h3><p class="text-xs text-slate-400">Residential address details</p></div></div>
      <div formGroupName="address" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="md:col-span-2"><label class="lbl">Street Address</label><input type="text" formControlName="street" placeholder="123, Park Street" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"/></div>
        <div><label class="lbl">City</label><input type="text" formControlName="city" placeholder="Mumbai" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"/></div>
        <div><label class="lbl">State</label><select formControlName="state" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all bg-white"><option value="">Select state</option><option>Andhra Pradesh</option><option>Delhi</option><option>Gujarat</option><option>Haryana</option><option>Karnataka</option><option>Kerala</option><option>Maharashtra</option><option>Rajasthan</option><option>Tamil Nadu</option><option>Telangana</option><option>Uttar Pradesh</option><option>West Bengal</option></select></div>
        <div><label class="lbl">PIN Code</label><input type="text" formControlName="pinCode" placeholder="400001" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"/></div>
      </div>
    </div>
    <!-- Section 3: Policy Details -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
      <div class="flex items-center gap-3 mb-5"><div class="w-7 h-7 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-cyan-700 text-xs font-bold">3</span></div><div><h3 class="text-sm font-bold text-slate-800">Policy Details</h3><p class="text-xs text-slate-400">Coverage and premium information</p></div></div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label class="lbl">Policy Type *</label><select formControlName="policyType" [class]="ic('policyType')"><option value="">Select type</option><option>Travel Insurance</option><option>Health Insurance</option><option>Motor Insurance</option><option>Home Insurance</option><option>Life Insurance</option><option>Business Insurance</option></select>@if(inv('policyType')){<p class="err">{{err('policyType')}}</p>}</div>
        <div><label class="lbl">Payment Frequency</label><select formControlName="paymentFrequency" [class]="ic('paymentFrequency')"><option>Monthly</option><option>Quarterly</option><option>Semi-Annual</option><option>Annual</option></select></div>
        <div><label class="lbl">Coverage Amount (₹) *</label><input type="number" formControlName="coverageAmount" placeholder="1000000" min="0" [class]="ic('coverageAmount')"/>@if(inv('coverageAmount')){<p class="err">{{err('coverageAmount')}}</p>}</div>
        <div><label class="lbl">Premium Amount (₹) *</label><input type="number" formControlName="premiumAmount" placeholder="15000" min="0" [class]="ic('premiumAmount')"/>@if(inv('premiumAmount')){<p class="err">{{err('premiumAmount')}}</p>}</div>
        <div><label class="lbl">Policy Start Date *</label><input type="date" formControlName="startDate" [class]="ic('startDate')"/>@if(inv('startDate')){<p class="err">{{err('startDate')}}</p>}</div>
        <div><label class="lbl">Policy End Date *</label><input type="date" formControlName="endDate" [class]="ic('endDate')"/>@if(inv('endDate')){<p class="err">{{err('endDate')}}</p>}</div>
      </div>
    </div>
    <!-- Section 4: Nominee -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
      <div class="flex items-center gap-3 mb-5"><div class="w-7 h-7 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-cyan-700 text-xs font-bold">4</span></div><div><h3 class="text-sm font-bold text-slate-800">Nominee Information</h3><p class="text-xs text-slate-400">Details of the policy nominee</p></div></div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label class="lbl">Nominee Name</label><input type="text" formControlName="nomineeName" placeholder="Jane Smith" [class]="ic('nomineeName')"/></div>
        <div><label class="lbl">Relationship</label><select formControlName="nomineeRelationship" [class]="ic('nomineeRelationship')"><option value="">Select relationship</option><option>Spouse</option><option>Child</option><option>Parent</option><option>Sibling</option><option>Other</option></select></div>
        <div><label class="lbl">Nominee Phone</label><input type="tel" formControlName="nomineePhone" placeholder="+91 98765 43210" [class]="ic('nomineePhone')"/></div>
        <div><label class="lbl">Nominee Date of Birth</label><input type="date" formControlName="nomineeDob" [class]="ic('nomineeDob')"/></div>
      </div>
    </div>
    <!-- Section 5: Medical + Notes -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
      <div class="flex items-center gap-3 mb-5"><div class="w-7 h-7 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-cyan-700 text-xs font-bold">5</span></div><div><h3 class="text-sm font-bold text-slate-800">Medical & Notes</h3><p class="text-xs text-slate-400">Health history and agent remarks</p></div></div>
      <div class="space-y-4">
        <div><label class="lbl">Medical History</label><textarea formControlName="medicalHistory" rows="3" placeholder="Any pre-existing conditions, medications, or surgeries..." class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all resize-none"></textarea></div>
        <div><label class="lbl">Agent Notes</label><textarea formControlName="agentNotes" rows="2" placeholder="Internal remarks or agent observations..." class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all resize-none"></textarea></div>
      </div>
    </div>
    @if(apiErr()){<div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">{{apiErr()}}</div>}
    <div class="flex justify-end gap-3">
      <a routerLink="/proposals" class="px-5 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">Cancel</a>
      <button type="submit" [disabled]="saving()" class="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-cyan-200 disabled:opacity-60 flex items-center gap-2 transition-colors">
        @if(saving()){<svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}Create Proposal
      </button>
    </div>
  </form>
</div>`, styles:[`.lbl{@apply block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide;}.err{@apply mt-1 text-xs text-red-500;}`] })
export class ProposalCreateComponent {
  private fb=inject(FormBuilder); private ps=inject(ProposalService);
  private router=inject(Router); private toast=inject(ToastService);
  saving=signal(false); apiErr=signal('');
  form=this.fb.group({
    holderName:['',[ Validators.required,Validators.minLength(2)]], email:['',[ Validators.required,Validators.email]],
    phone:['',[ Validators.required,Validators.pattern(/^[+]?[\d\s\-(). ]{7,20}$/)]], dob:['',Validators.required],
    gender:['',Validators.required], occupation:[''], annualIncome:[null as number|null],
    address: this.fb.group({ street:[''], city:[''], state:[''], pinCode:[''] }),
    policyType:['',Validators.required], paymentFrequency:['Annual'],
    coverageAmount:[null as number|null,[ Validators.required,Validators.min(0)]],
    premiumAmount:[null as number|null,[ Validators.required,Validators.min(0)]],
    startDate:['',Validators.required], endDate:['',Validators.required],
    nomineeName:[''], nomineeRelationship:[''], nomineePhone:[''], nomineeDob:[''],
    medicalHistory:[''], agentNotes:['']
  });
  inv(f:string){const c=this.form.get(f);return!!(c?.invalid&&(c.dirty||c.touched));}
  err(f:string){const e=this.form.get(f)?.errors;if(!e)return'';if(e['required'])return'Required.';if(e['email'])return'Valid email.';if(e['minlength'])return'Min '+e['minlength'].requiredLength+' chars.';if(e['min'])return'Min '+e['min'].min+'.';if(e['pattern'])return'Invalid format.';return'Invalid.';}
  ic(f:string){const b='w-full px-3.5 py-2.5 border rounded-xl text-sm outline-none transition-all ';return b+(this.inv(f)?'border-red-300 bg-red-50/50 focus:ring-2 focus:ring-red-100':'border-slate-200 bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-50');}
  submit(){if(this.form.invalid){this.form.markAllAsTouched();return;}this.saving.set(true);this.apiErr.set('');this.ps.create(this.form.value as any).subscribe({next:r=>{if(r.success){this.toast.success('Proposal created successfully');this.router.navigate(['/proposals']);}},error:e=>{this.apiErr.set(e.error?.message||'Failed to create proposal.');this.saving.set(false);}});}
}

import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { QuoteService } from '../../../services/quote.service';
import { ToastService } from '../../../services/toast.service';

@Component({ selector:'app-quote-create', standalone:true, imports:[ReactiveFormsModule,RouterLink], template:`
<div class="fade-in max-w-4xl space-y-5">
  <div class="flex items-center gap-3">
    <a routerLink="/quotes" class="p-2 hover:bg-slate-200 rounded-xl transition-colors"><svg class="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg></a>
    <div><h1 class="text-xl font-bold text-slate-900">New Quote</h1><p class="text-slate-500 text-sm">Create a new insurance quote for a client</p></div>
  </div>
  <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-5">
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
      <div class="flex items-center gap-3 mb-5"><div class="w-7 h-7 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-violet-700 text-xs font-bold">1</span></div><div><h3 class="text-sm font-bold text-slate-800">Personal Information</h3><p class="text-xs text-slate-400">Basic details of the policy holder</p></div></div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label class="lbl">Holder Name *</label><input type="text" formControlName="holderName" placeholder="John Smith" [class]="ic('holderName')"/>@if(inv('holderName')){<p class="err">{{err('holderName')}}</p>}</div>
        <div><label class="lbl">Email *</label><input type="email" formControlName="email" placeholder="john@example.com" [class]="ic('email')"/>@if(inv('email')){<p class="err">{{err('email')}}</p>}</div>
        <div><label class="lbl">Phone *</label><input type="tel" formControlName="phone" placeholder="+91 98765 43210" [class]="ic('phone')"/>@if(inv('phone')){<p class="err">{{err('phone')}}</p>}</div>
        <div><label class="lbl">Date of Birth *</label><input type="date" formControlName="dob" [class]="ic('dob')"/>@if(inv('dob')){<p class="err">{{err('dob')}}</p>}</div>
        <div><label class="lbl">Gender *</label><select formControlName="gender" [class]="ic('gender')"><option value="">Select gender</option><option>Male</option><option>Female</option><option>Other</option></select>@if(inv('gender')){<p class="err">{{err('gender')}}</p>}</div>
        <div><label class="lbl">Occupation</label><input type="text" formControlName="occupation" placeholder="e.g. Software Engineer" [class]="ic('occupation')"/></div>
      </div>
    </div>
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
      <div class="flex items-center gap-3 mb-5"><div class="w-7 h-7 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-violet-700 text-xs font-bold">2</span></div><div><h3 class="text-sm font-bold text-slate-800">Quote Details</h3><p class="text-xs text-slate-400">Coverage and premium information</p></div></div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label class="lbl">Policy Type *</label><select formControlName="policyType" [class]="ic('policyType')"><option value="">Select type</option><option>Travel Insurance</option><option>Health Insurance</option><option>Motor Insurance</option><option>Home Insurance</option><option>Life Insurance</option><option>Business Insurance</option></select>@if(inv('policyType')){<p class="err">{{err('policyType')}}</p>}</div>
        <div><label class="lbl">Payment Frequency</label><select formControlName="paymentFrequency" [class]="ic('paymentFrequency')"><option>Monthly</option><option>Quarterly</option><option>Semi-Annual</option><option>Annual</option></select></div>
        <div><label class="lbl">Coverage Amount (₹) *</label><input type="number" formControlName="coverageAmount" placeholder="1000000" min="0" [class]="ic('coverageAmount')"/>@if(inv('coverageAmount')){<p class="err">{{err('coverageAmount')}}</p>}</div>
        <div><label class="lbl">Estimated Premium (₹) *</label><input type="number" formControlName="estimatedPremium" placeholder="12000" min="0" [class]="ic('estimatedPremium')"/>@if(inv('estimatedPremium')){<p class="err">{{err('estimatedPremium')}}</p>}</div>
        <div><label class="lbl">Policy Start Date *</label><input type="date" formControlName="startDate" [class]="ic('startDate')"/>@if(inv('startDate')){<p class="err">{{err('startDate')}}</p>}</div>
        <div><label class="lbl">Policy End Date *</label><input type="date" formControlName="endDate" [class]="ic('endDate')"/>@if(inv('endDate')){<p class="err">{{err('endDate')}}</p>}</div>
        <div><label class="lbl">Quote Expiry Date</label><input type="date" formControlName="expiryDate" [class]="ic('expiryDate')"/></div>
      </div>
    </div>
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
      <div class="flex items-center gap-3 mb-5"><div class="w-7 h-7 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-violet-700 text-xs font-bold">3</span></div><div><h3 class="text-sm font-bold text-slate-800">Notes</h3><p class="text-xs text-slate-400">Additional remarks</p></div></div>
      <textarea formControlName="notes" rows="3" placeholder="Any remarks about this quote..." class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all resize-none"></textarea>
    </div>
    @if(apiErr()){<div class="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">{{ apiErr() }}</div>}
    <div class="flex justify-end gap-3">
      <a routerLink="/quotes" class="px-5 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">Cancel</a>
      <button type="submit" [disabled]="saving()" class="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-violet-200 disabled:opacity-60 flex items-center gap-2 transition-colors">
        @if(saving()){<svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
        Create Quote
      </button>
    </div>
  </form>
</div>`, styles:[`.lbl{@apply block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide;}.err{@apply mt-1 text-xs text-red-500;}`] })
export class QuoteCreateComponent {
  private fb=inject(FormBuilder); private qs=inject(QuoteService);
  private router=inject(Router); private toast=inject(ToastService);
  saving=signal(false); apiErr=signal('');
  form=this.fb.group({
    holderName:['',[ Validators.required, Validators.minLength(2)]],
    email:['',[ Validators.required, Validators.email]],
    phone:['',[ Validators.required, Validators.pattern(/^[+]?[\d\s\-(). ]{7,20}$/)]],
    dob:['', Validators.required], gender:['', Validators.required],
    occupation:[''],
    policyType:['', Validators.required], paymentFrequency:['Annual'],
    coverageAmount:[null as number|null,[ Validators.required, Validators.min(0)]],
    estimatedPremium:[null as number|null,[ Validators.required, Validators.min(0)]],
    startDate:['', Validators.required], endDate:['', Validators.required],
    expiryDate:[''], notes:['']
  });
  inv(f:string){const c=this.form.get(f);return!!(c?.invalid&&(c.dirty||c.touched));}
  err(f:string){const e=this.form.get(f)?.errors;if(!e)return'';if(e['required'])return'Required.';if(e['email'])return'Enter a valid email.';if(e['minlength'])return'Min '+e['minlength'].requiredLength+' chars.';if(e['min'])return'Min '+e['min'].min+'.';if(e['pattern'])return'Invalid format.';return'Invalid.';}
  ic(f:string){const b='w-full px-3.5 py-2.5 border rounded-xl text-sm outline-none transition-all ';return b+(this.inv(f)?'border-red-300 bg-red-50/50 focus:ring-2 focus:ring-red-100':'border-slate-200 bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-50');}
  submit(){if(this.form.invalid){this.form.markAllAsTouched();return;}this.saving.set(true);this.apiErr.set('');this.qs.create(this.form.value as any).subscribe({next:r=>{if(r.success){this.toast.success('Quote created successfully');this.router.navigate(['/quotes']);}},error:e=>{this.apiErr.set(e.error?.message||'Failed to create quote.');this.saving.set(false);}});}
}

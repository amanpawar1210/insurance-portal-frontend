import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DashboardService } from '../../services/dashboard.service';

@Component({ selector:'app-dashboard', standalone:true, imports:[RouterLink], template:`
<div class="fade-in space-y-6">
  <!-- Welcome -->
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div>
      <h1 class="text-2xl font-bold text-slate-900">Good {{ timeGreet() }}, {{ firstName() }} 👋</h1>
      <p class="text-slate-500 text-sm mt-0.5">Here's your insurance pipeline overview</p>
    </div>
    <div class="flex items-center gap-2">
      <a routerLink="/quotes/create" class="inline-flex items-center gap-1.5 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg> New Quote
      </a>
      <a routerLink="/proposals/create" class="inline-flex items-center gap-1.5 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg> New Proposal
      </a>
      <a routerLink="/policies/create" class="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg> New Policy
      </a>
    </div>
  </div>

  <!-- Top Metrics -->
  @if (loading()) {
    <div class="grid grid-cols-2 xl:grid-cols-4 gap-4">
      @for (i of [1,2,3,4]; track i) {
        <div class="bg-white rounded-2xl p-5 border border-slate-100 animate-pulse">
          <div class="h-3 bg-slate-200 rounded w-20 mb-4"></div><div class="h-8 bg-slate-200 rounded w-12 mb-2"></div><div class="h-2 bg-slate-100 rounded w-16"></div>
        </div>
      }
    </div>
  } @else {
    <div class="grid grid-cols-2 xl:grid-cols-4 gap-4">
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden hover:shadow-card-md transition-shadow">
        <div class="h-1 bg-gradient-to-r from-violet-500 to-violet-600"></div>
        <div class="p-5">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Quotes</span>
            <div class="w-8 h-8 bg-violet-50 rounded-lg flex items-center justify-center">
              <svg class="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
            </div>
          </div>
          <p class="text-3xl font-bold text-slate-900">{{ qTotal() }}</p>
          <div class="flex items-center gap-3 mt-2">
            <span class="text-xs text-slate-400">{{ qd().Draft || 0 }} draft</span>
            <span class="text-xs text-teal-600 font-semibold">{{ qd().Accepted || 0 }} accepted</span>
          </div>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden hover:shadow-card-md transition-shadow">
        <div class="h-1 bg-gradient-to-r from-cyan-500 to-cyan-600"></div>
        <div class="p-5">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Proposals</span>
            <div class="w-8 h-8 bg-cyan-50 rounded-lg flex items-center justify-center">
              <svg class="w-4 h-4 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            </div>
          </div>
          <p class="text-3xl font-bold text-slate-900">{{ prTotal() }}</p>
          <div class="flex items-center gap-3 mt-2">
            <span class="text-xs text-amber-600 font-semibold">{{ (prd()['Under Review']) || 0 }} under review</span>
            <span class="text-xs text-green-600 font-semibold">{{ prd().Approved || 0 }} approved</span>
          </div>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden hover:shadow-card-md transition-shadow">
        <div class="h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>
        <div class="p-5">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Policies</span>
            <div class="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <svg class="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            </div>
          </div>
          <p class="text-3xl font-bold text-slate-900">{{ poTotal() }}</p>
          <div class="flex items-center gap-3 mt-2">
            <span class="text-xs text-emerald-600 font-semibold">{{ pod().Active || 0 }} active</span>
            <span class="text-xs text-slate-400">{{ pod().Pending || 0 }} pending</span>
          </div>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden hover:shadow-card-md transition-shadow">
        <div class="h-1 bg-gradient-to-r from-emerald-500 to-emerald-600"></div>
        <div class="p-5">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Revenue</span>
            <div class="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
              <svg class="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
          </div>
          <p class="text-3xl font-bold text-slate-900">{{ fmtCurr(data()?.premiumRevenue) }}</p>
          <p class="text-xs text-slate-400 mt-2">Active policy premiums</p>
        </div>
      </div>
    </div>
  }

  <!-- Pipeline Funnel -->
  <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6">
    <h3 class="text-sm font-bold text-slate-700 mb-5 flex items-center gap-2">
      <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 010 2H4a1 1 0 01-1-1zm3 4a1 1 0 011-1h10a1 1 0 010 2H7a1 1 0 01-1-1zm3 4a1 1 0 011-1h4a1 1 0 010 2h-4a1 1 0 01-1-1z"/></svg>
      Sales Pipeline
    </h3>
    <div class="flex items-stretch gap-2">
      <a routerLink="/quotes" class="flex-1 bg-violet-50 hover:bg-violet-100 border border-violet-200 rounded-xl p-4 text-center transition-colors group">
        <div class="w-10 h-10 bg-violet-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
        </div>
        <p class="text-2xl font-bold text-violet-700">{{ qTotal() }}</p>
        <p class="text-xs font-semibold text-violet-600 mt-1">Quotes</p>
        <p class="text-[10px] text-violet-400 mt-0.5">{{ qd().Accepted || 0 }} accepted</p>
      </a>
      <div class="flex items-center text-slate-300 text-xl font-light px-1">→</div>
      <a routerLink="/proposals" class="flex-1 bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 rounded-xl p-4 text-center transition-colors group">
        <div class="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
        </div>
        <p class="text-2xl font-bold text-cyan-700">{{ prTotal() }}</p>
        <p class="text-xs font-semibold text-cyan-600 mt-1">Proposals</p>
        <p class="text-[10px] text-cyan-400 mt-0.5">{{ prd().Approved || 0 }} approved</p>
      </a>
      <div class="flex items-center text-slate-300 text-xl font-light px-1">→</div>
      <a routerLink="/policies" class="flex-1 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl p-4 text-center transition-colors group">
        <div class="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
        </div>
        <p class="text-2xl font-bold text-blue-700">{{ poTotal() }}</p>
        <p class="text-xs font-semibold text-blue-600 mt-1">Policies</p>
        <p class="text-[10px] text-blue-400 mt-0.5">{{ pod().Active || 0 }} active</p>
      </a>
    </div>
  </div>

  <!-- Recent Activity -->
  <div class="grid grid-cols-1 xl:grid-cols-3 gap-4">
    <!-- Recent Quotes -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card">
      <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-700 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-violet-500"></span> Recent Quotes
        </h3>
        <a routerLink="/quotes" class="text-xs text-blue-500 hover:text-blue-700 font-medium">View all →</a>
      </div>
      <div class="divide-y divide-slate-50">
        @for (q of recentQ(); track q._id) {
          <a [routerLink]="['/quotes', q._id]" class="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 transition-colors">
            <div class="flex-1 min-w-0">
              <p class="text-xs font-semibold text-slate-800 truncate">{{ q.holderName }}</p>
              <p class="text-[10px] text-slate-400 font-mono mt-0.5">{{ q.quoteNumber }}</p>
            </div>
            <span [class]="qBadge(q.status)">{{ q.status }}</span>
          </a>
        } @empty {
          <div class="px-5 py-8 text-center text-xs text-slate-400">No quotes yet</div>
        }
      </div>
    </div>
    <!-- Recent Proposals -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card">
      <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-700 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-cyan-500"></span> Recent Proposals
        </h3>
        <a routerLink="/proposals" class="text-xs text-blue-500 hover:text-blue-700 font-medium">View all →</a>
      </div>
      <div class="divide-y divide-slate-50">
        @for (p of recentPr(); track p._id) {
          <a [routerLink]="['/proposals', p._id]" class="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 transition-colors">
            <div class="flex-1 min-w-0">
              <p class="text-xs font-semibold text-slate-800 truncate">{{ p.holderName }}</p>
              <p class="text-[10px] text-slate-400 font-mono mt-0.5">{{ p.proposalNumber }}</p>
            </div>
            <span [class]="prBadge(p.status)">{{ p.status }}</span>
          </a>
        } @empty {
          <div class="px-5 py-8 text-center text-xs text-slate-400">No proposals yet</div>
        }
      </div>
    </div>
    <!-- Recent Policies -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card">
      <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-700 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-blue-600"></span> Recent Policies
        </h3>
        <a routerLink="/policies" class="text-xs text-blue-500 hover:text-blue-700 font-medium">View all →</a>
      </div>
      <div class="divide-y divide-slate-50">
        @for (p of recentPo(); track p._id) {
          <a [routerLink]="['/policies', p._id]" class="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 transition-colors">
            <div class="flex-1 min-w-0">
              <p class="text-xs font-semibold text-slate-800 truncate">{{ p.holderName }}</p>
              <p class="text-[10px] text-slate-400 font-mono mt-0.5">{{ p.policyNumber }}</p>
            </div>
            <span [class]="poBadge(p.status)">{{ p.status }}</span>
          </a>
        } @empty {
          <div class="px-5 py-8 text-center text-xs text-slate-400">No policies yet</div>
        }
      </div>
    </div>
  </div>
</div>` })
export class DashboardComponent implements OnInit {
  private ds = inject(DashboardService);
  private auth = inject(AuthService);
  loading = signal(true);
  data = signal<any>(null);
  qd = () => this.data()?.quotes ?? {};
  prd = () => this.data()?.proposals ?? {};
  pod = () => this.data()?.policies ?? {};
  qTotal = () => Object.values(this.qd()).reduce((a:any,b:any)=>a+b,0) as number;
  prTotal = () => Object.values(this.prd()).reduce((a:any,b:any)=>a+b,0) as number;
  poTotal = () => Object.values(this.pod()).reduce((a:any,b:any)=>a+b,0) as number;
  recentQ = () => this.data()?.recentQuotes ?? [];
  recentPr = () => this.data()?.recentProposals ?? [];
  recentPo = () => this.data()?.recentPolicies ?? [];
  firstName = computed(() => (this.auth.currentUser()?.name ?? 'there').split(' ')[0]);
  timeGreet() { const h=new Date().getHours(); return h<12?'morning':h<17?'afternoon':'evening'; }
  fmtCurr(n?: number) { return '₹'+(n??0).toLocaleString('en-IN'); }
  ngOnInit() {
    this.ds.getStats().subscribe({ next:r=>{ if(r.success) this.data.set(r.data); this.loading.set(false); }, error:()=>this.loading.set(false) });
  }
  qBadge(s:string){const m:Record<string,string>={Draft:'bg-slate-100 text-slate-600 border-slate-200',Sent:'bg-blue-50 text-blue-700 border-blue-200',Accepted:'bg-teal-50 text-teal-700 border-teal-200',Rejected:'bg-red-50 text-red-600 border-red-200',Expired:'bg-orange-50 text-orange-600 border-orange-200',Converted:'bg-emerald-50 text-emerald-700 border-emerald-200'};return 'inline-flex px-2 py-0.5 rounded-lg text-[10px] font-semibold border '+(m[s]??'bg-slate-100 text-slate-600 border-slate-200');}
  prBadge(s:string){const m:Record<string,string>={Draft:'bg-slate-100 text-slate-600 border-slate-200',Submitted:'bg-blue-50 text-blue-700 border-blue-200','Under Review':'bg-amber-50 text-amber-700 border-amber-200',Approved:'bg-green-50 text-green-700 border-green-200',Rejected:'bg-red-50 text-red-600 border-red-200','Converted to Policy':'bg-emerald-50 text-emerald-700 border-emerald-200'};return 'inline-flex px-2 py-0.5 rounded-lg text-[10px] font-semibold border '+(m[s]??'bg-slate-100 text-slate-600 border-slate-200');}
  poBadge(s:string){const m:Record<string,string>={Active:'bg-emerald-50 text-emerald-700 border-emerald-200',Pending:'bg-amber-50 text-amber-700 border-amber-200',Expired:'bg-red-50 text-red-600 border-red-200',Cancelled:'bg-slate-100 text-slate-600 border-slate-200'};return 'inline-flex px-2 py-0.5 rounded-lg text-[10px] font-semibold border '+(m[s]??'bg-slate-100 text-slate-600 border-slate-200');}
}

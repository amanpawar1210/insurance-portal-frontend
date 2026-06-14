import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProposalService } from '../../../services/proposal.service';
import { ToastService } from '../../../services/toast.service';
@Component({ selector:'app-proposal-list', standalone:true, imports:[RouterLink], template:`
<div class="fade-in space-y-4">
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
    <div><h1 class="text-xl font-bold text-slate-900">Proposals</h1><p class="text-slate-500 text-sm">Manage insurance proposal pipeline and reviews</p></div>
    <a routerLink="/proposals/create" class="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-md shadow-cyan-200 self-start sm:self-auto">
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>New Proposal
    </a>
  </div>
  <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-4">
    <div class="flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0"/></svg>
        <input type="text" placeholder="Search proposals by name, email, or proposal number..." [value]="search()" (input)="onSearch($event)" class="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"/>
      </div>
      <select [value]="sFilter()" (change)="onSF($event)" class="px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-100 outline-none bg-white min-w-[165px] text-slate-700">
        <option value="">All Statuses</option>
        <option>Draft</option><option>Submitted</option><option>Under Review</option><option>Approved</option><option>Rejected</option><option>Converted to Policy</option>
      </select>
      <select [value]="tFilter()" (change)="onTF($event)" class="px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-100 outline-none bg-white min-w-[165px] text-slate-700">
        <option value="">All Types</option>
        <option>Travel Insurance</option><option>Health Insurance</option><option>Motor Insurance</option><option>Home Insurance</option><option>Life Insurance</option><option>Business Insurance</option>
      </select>
    </div>
  </div>
  <div class="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
    @if(loading()){
      <div class="p-8 space-y-4">@for(i of [1,2,3,4,5];track i){<div class="animate-pulse flex items-center gap-4"><div class="h-4 bg-slate-200 rounded w-32"></div><div class="h-4 bg-slate-200 rounded flex-1"></div><div class="h-6 bg-slate-100 rounded-lg w-24"></div><div class="h-4 bg-slate-200 rounded w-20"></div></div>}</div>
    } @else if(items().length===0) {
      <div class="text-center py-16">
        <div class="w-14 h-14 bg-cyan-50 rounded-2xl flex items-center justify-center mx-auto mb-4"><svg class="w-7 h-7 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg></div>
        <h3 class="text-slate-600 font-semibold mb-1">No proposals found</h3>
        <p class="text-slate-400 text-sm mb-4">{{ (search()||sFilter()||tFilter()) ? 'Try adjusting your filters.' : 'Create your first proposal.' }}</p>
        @if(!search()&&!sFilter()&&!tFilter()){<a routerLink="/proposals/create" class="inline-flex items-center gap-2 bg-cyan-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-cyan-700 transition-colors">New Proposal</a>}
      </div>
    } @else {
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50 border-b border-slate-100">
            <tr>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Proposal #</th>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Client</th>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider hidden md:table-cell">Type</th>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Coverage</th>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider hidden sm:table-cell">Premium</th>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
              <th class="px-5 py-3.5 text-right text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            @for(p of items();track p._id){
              <tr class="hover:bg-slate-50/70 transition-colors group">
                <td class="px-5 py-4 whitespace-nowrap"><span class="font-mono text-xs text-cyan-600 font-bold">{{ p.proposalNumber }}</span></td>
                <td class="px-5 py-4"><p class="text-sm font-semibold text-slate-800">{{ p.holderName }}</p><p class="text-xs text-slate-400 mt-0.5">{{ p.email }}</p></td>
                <td class="px-5 py-4 hidden md:table-cell"><span class="text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded-lg font-medium">{{ p.policyType }}</span></td>
                <td class="px-5 py-4 hidden lg:table-cell whitespace-nowrap"><span class="text-sm font-semibold text-slate-700">{{ fmtCurr(p.coverageAmount) }}</span></td>
                <td class="px-5 py-4 hidden sm:table-cell whitespace-nowrap"><span class="text-sm font-bold text-slate-800">{{ fmtCurr(p.premiumAmount) }}</span></td>
                <td class="px-5 py-4 whitespace-nowrap"><span [class]="badge(p.status)">{{ p.status }}</span></td>
                <td class="px-5 py-4 text-right whitespace-nowrap">
                  <div class="flex items-center justify-end gap-1 opacity-80 group-hover:opacity-100">
                    <a [routerLink]="['/proposals',p._id]" class="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors" title="View"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg></a>
                    <a [routerLink]="['/proposals',p._id,'edit']" class="p-1.5 rounded-lg hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 transition-colors" title="Edit"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg></a>
                    <button (click)="openDel(p._id,p.holderName)" class="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors" title="Delete"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
      @if(pg()&&pg()!.pages>1){
        <div class="px-5 py-4 border-t border-slate-100 flex items-center justify-between">
          <p class="text-xs text-slate-500">Showing {{ showF() }}–{{ showT() }} of {{ pg()!.total }}</p>
          <div class="flex gap-1.5">
            <button (click)="goto(page()-1)" [disabled]="page()<=1" class="px-3 py-1.5 border border-slate-200 rounded-lg text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-colors">← Prev</button>
            @for(p of pages();track p){<button (click)="goto(p)" [class]="p===page()?'px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold':'px-3 py-1.5 border border-slate-200 rounded-lg text-xs hover:bg-slate-50 transition-colors'">{{p}}</button>}
            <button (click)="goto(page()+1)" [disabled]="page()>=pg()!.pages" class="px-3 py-1.5 border border-slate-200 rounded-lg text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-colors">Next →</button>
          </div>
        </div>
      }
    }
  </div>
  @if(showDel()){
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 slide-up">
        <h3 class="font-bold text-slate-900 mb-2">Delete Proposal?</h3>
        <p class="text-sm text-slate-500 mb-5">Permanently delete proposal for <strong>{{ delName() }}</strong>?</p>
        <div class="flex gap-2.5"><button (click)="showDel.set(false)" class="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button><button (click)="doDelete()" [disabled]="deleting()" class="flex-1 bg-red-600 text-white py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60">{{ deleting()?'Deleting...':'Delete' }}</button></div>
      </div>
    </div>
  }
</div>` })
export class ProposalListComponent implements OnInit {
  private ps=inject(ProposalService); private toast=inject(ToastService);
  items=signal<any[]>([]); pg=signal<any>(null); loading=signal(true);
  search=signal(''); sFilter=signal(''); tFilter=signal(''); page=signal(1);
  showDel=signal(false); delId=signal(''); delName=signal(''); deleting=signal(false);
  ngOnInit(){this.load();}
  private timer:any;
  onSearch(e:Event){this.search.set((e.target as HTMLInputElement).value);this.page.set(1);clearTimeout(this.timer);this.timer=setTimeout(()=>this.load(),400);}
  onSF(e:Event){this.sFilter.set((e.target as HTMLSelectElement).value);this.page.set(1);this.load();}
  onTF(e:Event){this.tFilter.set((e.target as HTMLSelectElement).value);this.page.set(1);this.load();}
  goto(p:number){this.page.set(p);this.load();}
  private load(){this.loading.set(true);this.ps.getAll({page:this.page(),limit:10,search:this.search(),status:this.sFilter(),policyType:this.tFilter()}).subscribe({next:r=>{if(r.success&&r.data){this.items.set((r.data as any).proposals);this.pg.set((r.data as any).pagination);}this.loading.set(false);},error:()=>this.loading.set(false)});}
  openDel(id:string,name:string){this.delId.set(id);this.delName.set(name);this.showDel.set(true);}
  doDelete(){this.deleting.set(true);this.ps.delete(this.delId()).subscribe({next:()=>{this.toast.success('Proposal deleted');this.showDel.set(false);this.deleting.set(false);this.load();},error:e=>{this.toast.error(e.error?.message||'Delete failed');this.deleting.set(false);}});}
  showF(){const p=this.pg();return p?(p.page-1)*p.limit+1:0;}
  showT(){const p=this.pg();return p?Math.min(p.page*p.limit,p.total):0;}
  pages(){const t=this.pg()?.pages??0,c=this.page(),s=Math.max(1,c-2),e=Math.min(t,c+2);return Array.from({length:e-s+1},(_,i)=>s+i);}
  fmtCurr(n:number){return '₹'+(n??0).toLocaleString('en-IN');}
  badge(s:string){const m:Record<string,string>={Draft:'bg-slate-100 text-slate-600 border-slate-200',Submitted:'bg-blue-50 text-blue-700 border-blue-200','Under Review':'bg-amber-50 text-amber-700 border-amber-200',Approved:'bg-green-50 text-green-700 border-green-200',Rejected:'bg-red-50 text-red-600 border-red-200','Converted to Policy':'bg-emerald-50 text-emerald-700 border-emerald-200'};return 'inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold border '+(m[s]??'bg-slate-100 text-slate-600 border-slate-200');}
}

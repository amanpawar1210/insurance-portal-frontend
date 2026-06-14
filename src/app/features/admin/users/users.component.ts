import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../../services/admin.service';
import { ToastService } from '../../../services/toast.service';

@Component({ selector:'app-users', standalone:true, imports:[FormsModule], template:`
<div class="fade-in space-y-5">
  <!-- Header + Stats -->
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
    <div><h1 class="text-xl font-bold text-slate-900">User Management</h1><p class="text-slate-500 text-sm">Manage platform users, roles and access</p></div>
    <button (click)="showAdd.set(true)" class="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-md self-start sm:self-auto">
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>Add User
    </button>
  </div>

  <!-- System Stats -->
  @if(sysStats()){
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div class="bg-white border border-slate-100 rounded-xl p-4 shadow-card"><p class="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-1">Total Users</p><p class="text-2xl font-bold text-slate-800">{{ sysStats().totalUsers || 0 }}</p></div>
      <div class="bg-white border border-slate-100 rounded-xl p-4 shadow-card"><p class="text-xs text-violet-400 font-semibold uppercase tracking-wide mb-1">Quotes</p><p class="text-2xl font-bold text-slate-800">{{ sysStats().totalQuotes || 0 }}</p></div>
      <div class="bg-white border border-slate-100 rounded-xl p-4 shadow-card"><p class="text-xs text-cyan-400 font-semibold uppercase tracking-wide mb-1">Proposals</p><p class="text-2xl font-bold text-slate-800">{{ sysStats().totalProposals || 0 }}</p></div>
      <div class="bg-white border border-slate-100 rounded-xl p-4 shadow-card"><p class="text-xs text-blue-400 font-semibold uppercase tracking-wide mb-1">Policies</p><p class="text-2xl font-bold text-slate-800">{{ sysStats().totalPolicies || 0 }}</p></div>
    </div>
  }

  <!-- Filters -->
  <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-4">
    <div class="flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0"/></svg>
        <input type="text" placeholder="Search users by name or email..." [value]="search()" (input)="onSearch($event)" class="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"/>
      </div>
      <select [value]="roleFilter()" (change)="onRF($event)" class="px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-100 outline-none bg-white min-w-[140px] text-slate-700">
        <option value="">All Roles</option><option>admin</option><option>agent</option><option>user</option>
      </select>
    </div>
  </div>

  <!-- Users Table -->
  <div class="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
    @if(loading()){
      <div class="p-8 space-y-4">@for(i of [1,2,3,4,5];track i){<div class="animate-pulse flex items-center gap-4"><div class="w-9 h-9 bg-slate-200 rounded-xl flex-shrink-0"></div><div class="h-4 bg-slate-200 rounded flex-1"></div><div class="h-4 bg-slate-200 rounded w-24"></div><div class="h-6 bg-slate-100 rounded-lg w-16"></div><div class="h-4 bg-slate-200 rounded w-20"></div></div>}</div>
    } @else if(users().length===0){
      <div class="text-center py-16">
        <div class="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><svg class="w-7 h-7 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg></div>
        <h3 class="text-slate-600 font-semibold mb-1">No users found</h3><p class="text-slate-400 text-sm">Try adjusting your search or add a new user.</p>
      </div>
    } @else {
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50 border-b border-slate-100">
            <tr>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">User</th>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider hidden sm:table-cell">Email</th>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Role</th>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider hidden md:table-cell">Status</th>
              <th class="px-5 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Joined</th>
              <th class="px-5 py-3.5 text-right text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            @for(u of users();track u._id){
              <tr class="hover:bg-slate-50/70 transition-colors group">
                <td class="px-5 py-4">
                  <div class="flex items-center gap-3">
                    <div [class]="avatarBg(u.role)" class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span class="text-white text-xs font-bold">{{ u.name?.charAt(0)?.toUpperCase() || '?' }}</span>
                    </div>
                    <div><p class="text-sm font-semibold text-slate-800">{{ u.name }}</p><p class="text-xs text-slate-400 sm:hidden">{{ u.email }}</p></div>
                  </div>
                </td>
                <td class="px-5 py-4 hidden sm:table-cell"><p class="text-sm text-slate-600">{{ u.email }}</p></td>
                <td class="px-5 py-4">
                  <select [value]="u.role" (change)="changeRole(u._id,u.name,$event)" class="text-xs font-semibold px-2.5 py-1.5 border rounded-lg outline-none transition-colors cursor-pointer" [class]="roleSelectClass(u.role)">
                    <option value="admin">admin</option><option value="agent">agent</option><option value="user">user</option>
                  </select>
                </td>
                <td class="px-5 py-4 hidden md:table-cell">
                  <span [class]="u.isActive!==false?'bg-emerald-50 text-emerald-700 border-emerald-200':'bg-slate-100 text-slate-500 border-slate-200'" class="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold border">
                    {{ u.isActive!==false?'Active':'Inactive' }}
                  </span>
                </td>
                <td class="px-5 py-4 hidden lg:table-cell"><span class="text-xs text-slate-400">{{ fmtDate(u.createdAt) }}</span></td>
                <td class="px-5 py-4 text-right">
                  <button (click)="openDel(u._id,u.name)" class="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors opacity-60 group-hover:opacity-100">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
      @if(pg()&&pg()!.pages>1){
        <div class="px-5 py-4 border-t border-slate-100 flex items-center justify-between">
          <p class="text-xs text-slate-500">{{ users().length }} of {{ pg()!.total }} users</p>
          <div class="flex gap-1.5">
            <button (click)="goto(page()-1)" [disabled]="page()<=1" class="px-3 py-1.5 border border-slate-200 rounded-lg text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-40">← Prev</button>
            <button (click)="goto(page()+1)" [disabled]="page()>=pg()!.pages" class="px-3 py-1.5 border border-slate-200 rounded-lg text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-40">Next →</button>
          </div>
        </div>
      }
    }
  </div>

  <!-- Add User Modal -->
  @if(showAdd()){
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 slide-up">
        <h3 class="font-bold text-slate-900 text-lg mb-1">Add New User</h3>
        <p class="text-sm text-slate-500 mb-5">Create a new platform account</p>
        <div class="space-y-4">
          <div><label class="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Full Name *</label><input type="text" [(ngModel)]="newName" placeholder="John Smith" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"/></div>
          <div><label class="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Email *</label><input type="email" [(ngModel)]="newEmail" placeholder="john@company.com" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"/></div>
          <div><label class="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Password *</label><input type="password" [(ngModel)]="newPassword" placeholder="Min. 6 characters" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"/></div>
          <div><label class="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Role</label><select [(ngModel)]="newRole" class="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 bg-white transition-all"><option value="user">User</option><option value="agent">Agent</option><option value="admin">Admin</option></select></div>
        </div>
        @if(addErr()){<div class="mt-3 bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-xl text-xs">{{ addErr() }}</div>}
        <div class="flex gap-2.5 mt-5">
          <button (click)="showAdd.set(false);addErr.set('')" class="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">Cancel</button>
          <button (click)="addUser()" [disabled]="adding()" class="flex-1 bg-slate-800 hover:bg-slate-900 text-white py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60 flex items-center justify-center gap-2 transition-colors">
            @if(adding()){<svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}Create User
          </button>
        </div>
      </div>
    </div>
  }

  <!-- Delete Modal -->
  @if(showDel()){
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 slide-up">
        <h3 class="font-bold text-slate-900 mb-2">Delete User?</h3>
        <p class="text-sm text-slate-500 mb-5">Permanently delete <strong>{{ delName() }}</strong>? This action cannot be undone.</p>
        <div class="flex gap-2.5"><button (click)="showDel.set(false)" class="flex-1 border border-slate-200 text-slate-600 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button><button (click)="doDelete()" [disabled]="deleting()" class="flex-1 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60 transition-colors">{{ deleting()?'Deleting...':'Delete' }}</button></div>
      </div>
    </div>
  }
</div>` })
export class UsersComponent implements OnInit {
  private as=inject(AdminService); private toast=inject(ToastService);
  users=signal<any[]>([]); pg=signal<any>(null); loading=signal(true); sysStats=signal<any>(null);
  search=signal(''); roleFilter=signal(''); page=signal(1);
  showDel=signal(false); delId=signal(''); delName=signal(''); deleting=signal(false);
  showAdd=signal(false); newName=''; newEmail=''; newPassword=''; newRole='agent';
  adding=signal(false); addErr=signal('');
  ngOnInit(){this.load();this.loadStats();}
  private timer:any;
  onSearch(e:Event){this.search.set((e.target as HTMLInputElement).value);this.page.set(1);clearTimeout(this.timer);this.timer=setTimeout(()=>this.load(),400);}
  onRF(e:Event){this.roleFilter.set((e.target as HTMLSelectElement).value);this.page.set(1);this.load();}
  goto(p:number){this.page.set(p);this.load();}
  private load(){this.loading.set(true);this.as.getUsers({page:this.page(),limit:15,search:this.search(),role:this.roleFilter()}).subscribe({next:r=>{if(r.success&&r.data){this.users.set((r.data as any).users);this.pg.set((r.data as any).pagination);}this.loading.set(false);},error:()=>this.loading.set(false)});}
  private loadStats(){this.as.getStats().subscribe({next:r=>{if(r.success&&r.data)this.sysStats.set(r.data);},error:()=>{}});}
  changeRole(id:string,name:string,e:Event){const role=(e.target as HTMLSelectElement).value;this.as.updateRole(id,role).subscribe({next:()=>{this.toast.success(`${name} is now ${role}`);this.load();},error:err=>{this.toast.error(err.error?.message||'Role update failed');}});}
  openDel(id:string,name:string){this.delId.set(id);this.delName.set(name);this.showDel.set(true);}
  doDelete(){this.deleting.set(true);this.as.deleteUser(this.delId()).subscribe({next:()=>{this.toast.success('User deleted');this.showDel.set(false);this.deleting.set(false);this.load();this.loadStats();},error:e=>{this.toast.error(e.error?.message||'Delete failed');this.deleting.set(false);}});}
  addUser(){if(!this.newName||!this.newEmail||!this.newPassword){this.addErr.set('All fields required.');return;}if(this.newPassword.length<6){this.addErr.set('Password min 6 chars.');return;}this.adding.set(true);this.addErr.set('');this.as.createUser({name:this.newName,email:this.newEmail,password:this.newPassword,confirmPassword:this.newPassword,role:this.newRole}).subscribe({next:r=>{if(r.success){this.toast.success('User created');this.showAdd.set(false);this.newName='';this.newEmail='';this.newPassword='';this.newRole='agent';this.load();this.loadStats();}this.adding.set(false);},error:e=>{this.addErr.set(e.error?.message||'Failed to create user');this.adding.set(false);}});}
  fmtDate(d:string){try{return d?new Date(d).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}):'—'}catch{return'—';}}
  avatarBg(role:string){return{admin:'bg-gradient-to-br from-violet-500 to-violet-700',agent:'bg-gradient-to-br from-blue-500 to-blue-700',user:'bg-gradient-to-br from-slate-500 to-slate-700'}[role]||'bg-slate-600';}
  roleSelectClass(r:string){return{admin:'bg-violet-50 text-violet-700 border-violet-200',agent:'bg-blue-50 text-blue-700 border-blue-200',user:'bg-slate-100 text-slate-600 border-slate-200'}[r]||'bg-slate-100 text-slate-600 border-slate-200';}
}

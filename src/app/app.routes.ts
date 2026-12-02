import { Routes } from '@angular/router';
import { MemberList } from './components/member-list/member-list';
import { MemberForm } from './components/member-form/member-form';
import { MemberDetail } from './components/member-detail/member-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'members', pathMatch: 'full' },
  { path: 'members', component: MemberList },
  { path: 'members/add', component: MemberForm },
  { path: 'members/edit/:id', component: MemberForm },
  { path: 'members/:id', component: MemberDetail },
  { path: '**', redirectTo: 'members' }
];

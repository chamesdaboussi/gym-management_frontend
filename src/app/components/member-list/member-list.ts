import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Member } from '../../model/member';
import { MemberService } from '../../service/member.service';
import { httpError } from '../../service/http-error';
import { MemberAgePipe } from '../../pipes/member-age-pipe';
import { MemberActions } from '../member-actions/member-actions';
@Component({ selector: 'app-member-list', standalone: true, imports: [NgClass, UpperCasePipe, FormsModule, RouterLink, MemberAgePipe, MemberActions], templateUrl: './member-list.html', styleUrl: './member-list.css' })
export class MemberList implements OnInit {
  members: Member[] = [];
  search = ''; error = ''; message = ''; loading = false; deleting = false;
  constructor(private memberService: MemberService, private cdr: ChangeDetectorRef) {}
  ngOnInit(): void { this.loadMembers(); }
  get filteredMembers(): Member[] {
    return this.members.filter(m => `${m.fullName ?? ''} ${m.email ?? ''} ${m.phone ?? ''}`.toLowerCase().includes(this.search.trim().toLowerCase()));
  }
  loadMembers(): void {
    this.loading = true; this.error = '';
    this.memberService.getAllMembers().subscribe({
      next: data => { this.members = data; this.loading = false; this.cdr.markForCheck(); },
      error: err => { this.error = httpError(err, 'Chargement'); this.loading = false; this.cdr.markForCheck(); }
    });
  }
  deleteMember(id: number): void {
    if (this.deleting || !confirm('Confirmer la suppression ?')) return;
    this.deleting = true; this.error = ''; this.message = '';
    this.memberService.deleteMember(id).subscribe({
      next: () => { this.members = this.members.filter(m => m.id !== id); this.deleting = false; this.message = 'Membre supprimé.'; this.cdr.markForCheck(); },
      error: err => { this.error = httpError(err, 'Suppression'); this.deleting = false; this.cdr.markForCheck(); }
    });
  }
}

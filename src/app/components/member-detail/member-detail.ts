import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Member } from '../../model/member';
import { MemberService } from '../../service/member.service';
import { httpError } from '../../service/http-error';
@Component({ selector: 'app-member-detail', standalone: true, imports: [RouterLink], templateUrl: './member-detail.html', styleUrl: './member-detail.css' })
export class MemberDetail implements OnInit {
  member: Member | null = null; error = ''; loading = true;
  constructor(private memberService: MemberService, private route: ActivatedRoute, private cdr: ChangeDetectorRef) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isSafeInteger(id) || id <= 0) { this.error = 'Identifiant invalide.'; this.loading = false; return; }
    this.memberService.getMemberById(id).subscribe({
      next: data => { this.member = data; this.loading = false; this.cdr.markForCheck(); },
      error: err => { this.error = httpError(err, 'Recherche du membre (il peut être introuvable)'); this.loading = false; this.cdr.markForCheck(); }
    });
  }
}

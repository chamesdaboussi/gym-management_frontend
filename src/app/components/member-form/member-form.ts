import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Member } from '../../model/member';
import { MemberService } from '../../service/member.service';
import { httpError } from '../../service/http-error';
@Component({ selector: 'app-member-form', standalone: true, imports: [ReactiveFormsModule, RouterLink], templateUrl: './member-form.html', styleUrl: './member-form.css' })
export class MemberForm implements OnInit {
  memberForm: FormGroup;
  memberId: number | null = null;
  error = ''; loading = false; loadFailed = false; saving = false;
  constructor(private fb: FormBuilder, private memberService: MemberService, private route: ActivatedRoute, private router: Router, private cdr: ChangeDetectorRef) {
    this.memberForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(255)]],
      age: [null, [Validators.required, Validators.min(16), Validators.max(2147483647), Validators.pattern(/^\d+$/)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
      phone: ['', Validators.pattern(/^[0-9]{8}$/)]
    });
  }
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id !== null) {
      this.memberId = Number(id);
      if (!Number.isSafeInteger(this.memberId) || this.memberId <= 0) { this.error = 'Identifiant invalide.'; this.loadFailed = true; return; }
      this.loadMember(this.memberId);
    }
  }
  loadMember(id: number): void {
    this.loading = true; this.error = ''; this.loadFailed = false;
    this.memberService.getMemberById(id).subscribe({
      next: member => { this.memberForm.patchValue(member); this.loading = false; this.cdr.markForCheck(); },
      error: err => { this.error = httpError(err, 'Chargement du membre (il peut être introuvable)'); this.loading = false; this.loadFailed = true; this.cdr.markForCheck(); }
    });
  }
  invalid(field: string): boolean { const c = this.memberForm.get(field); return !!(c?.invalid && c?.touched); }
  saveMember(): void {
    if (this.loading || this.loadFailed || this.saving) return;
    this.memberForm.markAllAsTouched();
    if (this.memberForm.invalid) return;
    const v = this.memberForm.getRawValue();
    const member: Member = { fullName: v.fullName.trim(), age: Number(v.age), email: v.email.trim(), phone: v.phone || null };
    this.error = ''; this.saving = true;
    const request = this.memberId === null ? this.memberService.addMember(member) : this.memberService.updateMember(this.memberId, member);
    request.subscribe({
      next: () => { this.saving = false; this.router.navigate(['/members']); },
      error: err => { this.error = httpError(err, 'Enregistrement'); this.saving = false; this.cdr.markForCheck(); }
    });
  }
}

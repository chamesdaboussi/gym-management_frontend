import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({ selector: 'app-member-actions', standalone: true, imports: [RouterLink], templateUrl: './member-actions.html', styleUrl: './member-actions.css' })
export class MemberActions {
  @Input({ required: true }) id!: number;
  @Input() busy = false;
  @Output() remove = new EventEmitter<number>();
  delete(): void { this.remove.emit(this.id); }
}

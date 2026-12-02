import { Pipe, PipeTransform } from '@angular/core';
@Pipe({ name: 'memberAge', standalone: true })
export class MemberAgePipe implements PipeTransform {
  transform(age: number): string { return `${age} ans`; }
}

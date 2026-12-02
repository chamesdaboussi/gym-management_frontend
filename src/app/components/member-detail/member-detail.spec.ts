import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { MemberService } from '../../service/member.service';
import { MemberDetail } from './member-detail';
describe('MemberDetail', () => {
  it('charge le membre demandé', () => {
    const member={id:1,fullName:'Test',age:20,email:'test@example.com',phone:null};
    const service={getMemberById:()=>of(member)} as unknown as MemberService;
    const route={snapshot:{paramMap:{get:()=> '1'}}} as unknown as ActivatedRoute;
    const cdr={markForCheck:()=>{}} as ChangeDetectorRef;
    const component=new MemberDetail(service,route,cdr); component.ngOnInit(); expect(component.member).toEqual(member);
  });
});

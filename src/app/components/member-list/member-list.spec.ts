import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { MemberService } from '../../service/member.service';
import { MemberList } from './member-list';
describe('MemberList', () => {
  it('charge la liste', async () => {
    await TestBed.configureTestingModule({ imports:[MemberList], providers:[provideRouter([]),{provide:MemberService,useValue:{getAllMembers:()=>of([])}}] }).compileComponents();
    const fixture=TestBed.createComponent(MemberList); fixture.detectChanges(); expect(fixture.componentInstance.members).toEqual([]);
  });
});

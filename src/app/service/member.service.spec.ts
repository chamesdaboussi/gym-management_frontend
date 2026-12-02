import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { MemberService } from './member.service';
describe('MemberService', () => {
  let service: MemberService; let http: HttpTestingController;
  beforeEach(() => { TestBed.configureTestingModule({providers:[provideHttpClient(),provideHttpClientTesting()]}); service=TestBed.inject(MemberService);http=TestBed.inject(HttpTestingController); });
  afterEach(() => http.verify());
  it('GET liste', () => { service.getAllMembers().subscribe(data=>expect(data).toEqual([])); const req=http.expectOne('/api/members'); expect(req.request.method).toBe('GET');req.flush([]); });
  it('DELETE texte', () => { service.deleteMember(1).subscribe(data=>expect(data).toBe('Member deleted')); const req=http.expectOne('/api/members/1');expect(req.request.method).toBe('DELETE');req.flush('Member deleted'); });
});

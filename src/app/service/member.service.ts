import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Member } from '../model/member';
@Injectable({ providedIn: 'root' })
export class MemberService {
  private apiUrl = '/api/members';
  constructor(private http: HttpClient) {}
  getAllMembers(): Observable<Member[]> { return this.http.get<Member[]>(this.apiUrl); }
  getMemberById(id: number): Observable<Member> { return this.http.get<Member>(`${this.apiUrl}/${id}`); }
  addMember(member: Member): Observable<Member> { return this.http.post<Member>(this.apiUrl, member); }
  updateMember(id: number, member: Member): Observable<Member> { return this.http.put<Member>(`${this.apiUrl}/${id}`, member); }
  deleteMember(id: number): Observable<string> { return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }); }
}

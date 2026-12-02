import { MemberActions } from './member-actions';
describe('MemberActions', () => { it('émet l’identifiant', () => { const component=new MemberActions();component.id=3;let id=0;component.remove.subscribe(v=>id=v);component.delete();expect(id).toBe(3); }); });

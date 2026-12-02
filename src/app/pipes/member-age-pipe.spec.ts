import { MemberAgePipe } from './member-age-pipe';
describe('MemberAgePipe', () => { it('affiche les années', () => expect(new MemberAgePipe().transform(23)).toBe('23 ans')); });

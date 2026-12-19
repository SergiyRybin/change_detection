import { analyse, median } from './analysis';
import { mockRows } from '../mock/mock-data';

describe('analyse', () => {
  const res = analyse(mockRows(), 15);

  it('медіана рахується окремо для кожної культури', () => {
    expect(Object.keys(res.medians).sort()).toEqual(['Озима пшениця', 'Ріпак', 'Соняшник'].sort());
    expect(median([1, 3, 2])).toBe(2);
  });

  it('БД5 — «Падіння» відносно медіани пшениці', () => {
    expect(res.fields.find((f) => f.name === 'БД5')?.status).toBe('decline');
  });

  it('поле без культури не розраховується', () => {
    expect(res.fields.some((f) => f.name === 'ГР1')).toBe(false);
    expect(res.noCrop.map((f) => f.name)).toEqual(['ГР1']);
  });
});

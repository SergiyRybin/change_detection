import { FieldRow } from '../types';

/** Демо-дані: 8 полів, 3 культури, одне поле без культури. */
const RAW: [number, string, number, string | null, number, number][] = [
  [1, 'БД4', 120.5, 'Озима пшениця', 0.62, 0.6],
  [2, 'БД5', 98.0, 'Озима пшениця', 0.58, 0.44],
  [3, 'ПЛ3', 257.0, 'Озима пшениця', 0.6, 0.61],
  [4, 'ЗЛ2', 64.2, 'Ріпак', 0.55, 0.57],
  [5, 'РЗ3', 80.1, 'Ріпак', 0.52, 0.41],
  [6, 'УР1', 140.0, 'Соняшник', 0.3, 0.29],
  [7, 'УР2', 110.3, 'Соняшник', 0.33, 0.31],
  [8, 'ГР1', 51.0, null, 0.2, 0.21],
];

export const mockRows = (): FieldRow[] =>
  RAW.map(([id, name, area, crop, ndviBefore, ndviAfter]) => ({
    id, name, area, crop, ndviBefore, ndviAfter,
    dateBefore: '2026-09-17', dateAfter: '2026-09-22',
  }));

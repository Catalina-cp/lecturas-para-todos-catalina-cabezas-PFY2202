import { formatDate } from '../utils/formatDate';

describe('formatDate', () => {
  test('convierte AAAA-MM-DD a DD-MM-AAAA', () => {
    expect(formatDate('2026-12-24')).toBe('24-12-2026');
  });

  test('ignora la parte horaria de una fecha ISO completa', () => {
    expect(formatDate('2026-01-05T23:59:00Z')).toBe('05-01-2026');
  });

  test.each([[undefined], [null], [123], ['no es fecha'], ['']])('devuelve "—" para %p', (value) => {
    expect(formatDate(value)).toBe('—');
  });
});

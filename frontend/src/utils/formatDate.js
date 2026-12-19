/**
 * Convierte una fecha ISO (AAAA-MM-DD) a DD-MM-AAAA sin pasar por `Date`,
 * para evitar desfases por zona horaria. Si el valor no es válido devuelve "—".
 */
export function formatDate(iso) {
  if (typeof iso !== 'string') return '—';
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return '—';
  const [, year, month, day] = match;
  return `${day}-${month}-${year}`;
}

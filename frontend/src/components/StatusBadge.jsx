const STATUS = {
  ACTIVO: { label: 'Prestado', classes: 'bg-amber-100 text-amber-800' },
  DEVUELTO: { label: 'Devuelto', classes: 'bg-emerald-100 text-emerald-800' },
};

export default function StatusBadge({ status }) {
  const { label, classes } = STATUS[status] ?? { label: status, classes: 'bg-stone-100 text-stone-700' };
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${classes}`}>{label}</span>;
}

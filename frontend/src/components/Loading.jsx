export default function Loading({ label = 'Cargando…' }) {
  return (
    <p role="status" className="py-10 text-center text-stone-500">
      {label}
    </p>
  );
}

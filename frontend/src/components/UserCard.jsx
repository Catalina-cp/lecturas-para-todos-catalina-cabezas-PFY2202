import LoanItem from './LoanItem';

export default function UserCard({ user }) {
  const activeLoans = user.loans.filter((loan) => loan.status === 'ACTIVO').length;
  const activeLabel = activeLoans === 1 ? 'préstamo activo' : 'préstamos activos';

  return (
    <article
      data-testid="user-card"
      aria-label={`Usuario ${user.name}`}
      className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-serif text-lg font-bold text-brand-700">{user.name}</h3>
          <p className="text-sm text-stone-500">{user.email}</p>
        </div>
        <span className="rounded bg-brand-50 px-2 py-1 text-sm font-medium text-brand-700">
          {activeLoans} {activeLabel}
        </span>
      </div>

      {user.loans.length === 0 ? (
        <p className="mt-3 text-sm text-stone-500">Sin préstamos registrados.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {user.loans.map((loan) => (
            <LoanItem key={loan.id} loan={loan} />
          ))}
        </ul>
      )}
    </article>
  );
}

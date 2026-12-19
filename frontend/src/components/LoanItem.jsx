import { formatDate } from '../utils/formatDate';
import StatusBadge from './StatusBadge';

export default function LoanItem({ loan }) {
  const { book } = loan;
  const returnLabel = loan.status === 'ACTIVO' ? 'Devolución prevista' : 'Devuelto el';

  return (
    <li data-testid="loan-item" className="rounded-md bg-stone-50 p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-stone-900">{book.title}</p>
          <p className="text-sm text-stone-600">{book.author}</p>
          <p className="text-xs text-stone-500">ISBN: {book.isbn}</p>
        </div>
        <StatusBadge status={loan.status} />
      </div>
      <p className="mt-2 flex flex-wrap gap-x-4 text-sm text-stone-700">
        <span>Préstamo: {formatDate(loan.loanDate)}</span>
        <span>
          {returnLabel}: {formatDate(loan.returnDate)}
        </span>
      </p>
    </li>
  );
}

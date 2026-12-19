import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Tabs, { VIEWS } from '../components/Tabs';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import StatusBadge from '../components/StatusBadge';
import LoanItem from '../components/LoanItem';
import UserCard from '../components/UserCard';
import UserList from '../components/UserList';
import GenreFilter from '../components/GenreFilter';
import BookCard from '../components/BookCard';
import { usersFixture, booksFixture } from '../test/fixtures';

describe('Header', () => {
  test('muestra el nombre de la biblioteca', () => {
    render(<Header />);
    expect(screen.getByRole('heading', { level: 1, name: 'Lecturas para Todos' })).toBeInTheDocument();
  });
});

describe('Tabs (React Router)', () => {
  const LocationDisplay = () => <p data-testid="path">{useLocation().pathname}</p>;

  test('muestra las dos secciones y marca la activa, también en subrutas', () => {
    render(
      <MemoryRouter initialEntries={['/libros/Novela']}>
        <Tabs />
      </MemoryRouter>,
    );

    expect(screen.getAllByRole('link')).toHaveLength(VIEWS.length);
    expect(screen.getByRole('link', { name: 'Libros por género' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Usuarios y préstamos' })).not.toHaveAttribute('aria-current');
  });

  test('al hacer clic cambia la ruta', async () => {
    render(
      <MemoryRouter initialEntries={['/usuarios']}>
        <Tabs />
        <LocationDisplay />
      </MemoryRouter>,
    );
    expect(screen.getByTestId('path')).toHaveTextContent('/usuarios');

    await userEvent.click(screen.getByRole('link', { name: 'Libros por género' }));

    expect(screen.getByTestId('path')).toHaveTextContent('/libros');
  });
});

describe('Loading y ErrorMessage', () => {
  test('Loading muestra la etiqueta indicada y una por defecto', () => {
    const { rerender } = render(<Loading />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');

    rerender(<Loading label="Cargando usuarios…" />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando usuarios…');
  });

  test('ErrorMessage muestra el mensaje y permite reintentar', async () => {
    const onRetry = jest.fn();
    render(<ErrorMessage message="Servidor caído" onRetry={onRetry} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Servidor caído');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  test('ErrorMessage sin onRetry no muestra el botón', () => {
    render(<ErrorMessage message="Error" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('StatusBadge', () => {
  test.each([
    ['ACTIVO', 'Prestado'],
    ['DEVUELTO', 'Devuelto'],
    ['OTRO', 'OTRO'],
  ])('estado %s se muestra como %s', (status, label) => {
    render(<StatusBadge status={status} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });
});

describe('LoanItem', () => {
  const [activeLoan, returnedLoan] = usersFixture[0].loans;

  test('préstamo activo: libro, ISBN, fecha de préstamo y devolución prevista', () => {
    render(<ul><LoanItem loan={activeLoan} /></ul>);

    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
    expect(screen.getByText('Gabriel García Márquez')).toBeInTheDocument();
    expect(screen.getByText('ISBN: 978-956-00000-1-9')).toBeInTheDocument();
    expect(screen.getByText('Préstamo: 10-12-2026')).toBeInTheDocument();
    expect(screen.getByText('Devolución prevista: 24-12-2026')).toBeInTheDocument();
    expect(screen.getByText('Prestado')).toBeInTheDocument();
  });

  test('préstamo devuelto: muestra la fecha en que se devolvió', () => {
    render(<ul><LoanItem loan={returnedLoan} /></ul>);

    expect(screen.getByText('Devuelto el: 19-11-2026')).toBeInTheDocument();
    expect(screen.getByText('Devuelto')).toBeInTheDocument();
  });
});

describe('UserCard', () => {
  test('muestra nombre, correo, cantidad de préstamos activos y cada préstamo', () => {
    render(<UserCard user={usersFixture[0]} />);

    expect(screen.getByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument();
    expect(screen.getByText('camila.rojas@example.com')).toBeInTheDocument();
    expect(screen.getByText('1 préstamo activo')).toBeInTheDocument();
    expect(screen.getAllByTestId('loan-item')).toHaveLength(2);
  });

  test('usa el plural cuando hay varios préstamos activos', () => {
    const base = usersFixture[0].loans[0];
    const user = { ...usersFixture[0], loans: [base, { ...base, id: 'lx' }] };
    render(<UserCard user={user} />);

    expect(screen.getByText('2 préstamos activos')).toBeInTheDocument();
  });

  test('indica cuando el usuario no tiene préstamos', () => {
    render(<UserCard user={usersFixture[1]} />);

    expect(screen.getByText('0 préstamos activos')).toBeInTheDocument();
    expect(screen.getByText('Sin préstamos registrados.')).toBeInTheDocument();
    expect(screen.queryByTestId('loan-item')).not.toBeInTheDocument();
  });
});

describe('UserList', () => {
  test('muestra una tarjeta por usuario', () => {
    render(<UserList users={usersFixture} />);
    expect(screen.getAllByTestId('user-card')).toHaveLength(2);
  });

  test('muestra un mensaje si no hay usuarios', () => {
    render(<UserList users={[]} />);
    expect(screen.getByText('No se encontraron usuarios.')).toBeInTheDocument();
  });
});

describe('GenreFilter', () => {
  const genres = ['Fantasía', 'Novela'];

  test('marca el género seleccionado', () => {
    render(<GenreFilter genres={genres} selected="Novela" onSelect={() => {}} />);

    expect(screen.getByRole('button', { name: 'Novela' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Fantasía' })).toHaveAttribute('aria-pressed', 'false');
  });

  test('informa el género elegido', async () => {
    const onSelect = jest.fn();
    render(<GenreFilter genres={genres} selected="Novela" onSelect={onSelect} />);

    await userEvent.click(screen.getByRole('button', { name: 'Fantasía' }));

    expect(onSelect).toHaveBeenCalledWith('Fantasía');
  });
});

describe('BookCard', () => {
  test('muestra detalle del libro, copias y usuarios con copias prestadas', () => {
    render(<BookCard book={booksFixture[0]} />);

    expect(screen.getByRole('heading', { name: 'Cien años de soledad' })).toBeInTheDocument();
    expect(screen.getByText('Gabriel García Márquez')).toBeInTheDocument();
    expect(screen.getByText('ISBN: 978-956-00000-1-9')).toBeInTheDocument();
    expect(screen.getByText('Total: 3')).toBeInTheDocument();
    expect(screen.getByText('Prestadas: 2')).toBeInTheDocument();
    expect(screen.getByText('Disponibles: 1')).toBeInTheDocument();
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Desde 10-12-2026 hasta 24-12-2026')).toBeInTheDocument();
    expect(screen.getByText('Matías González')).toBeInTheDocument();
  });

  test('si no hay copias prestadas lo indica', () => {
    render(<BookCard book={booksFixture[1]} />);

    expect(screen.getByText('Sin copias prestadas actualmente.')).toBeInTheDocument();
    expect(screen.getByTestId('available-copies')).toHaveClass('bg-emerald-100');
  });

  test('resalta cuando no quedan copias disponibles', () => {
    render(<BookCard book={booksFixture[2]} />);

    expect(screen.getByText('Disponibles: 0')).toHaveClass('bg-red-100');
  });
});

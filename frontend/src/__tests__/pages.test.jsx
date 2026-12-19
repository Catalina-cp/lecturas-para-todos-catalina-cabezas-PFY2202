import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes, useLocation } from 'react-router-dom';
import BookList from '../components/BookList';
import UsersPage from '../pages/UsersPage';
import BooksPage from '../pages/BooksPage';
import App from '../App';
import { getUsersWithLoans, getGenres, getBooksByGenre } from '../services/api';
import { usersFixture, genresFixture, booksFixture } from '../test/fixtures';
import { renderWithProviders } from '../test/renderWithProviders';

jest.mock('../services/api');

beforeEach(() => {
  jest.resetAllMocks();
});

const LocationDisplay = () => <p data-testid="path">{useLocation().pathname}</p>;

const renderBooksPage = (route) =>
  renderWithProviders(
    <>
      <Routes>
        <Route path="/libros" element={<BooksPage />} />
        <Route path="/libros/:genre" element={<BooksPage />} />
      </Routes>
      <LocationDisplay />
    </>,
    { route },
  );

describe('BookList (Redux + GraphQL)', () => {
  test('consulta los libros del género y muestra una tarjeta por libro', async () => {
    getBooksByGenre.mockResolvedValue(booksFixture);
    renderWithProviders(<BookList genre="Novela" />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando libros de Novela…');
    expect(await screen.findAllByTestId('book-card')).toHaveLength(3);
    expect(getBooksByGenre).toHaveBeenCalledWith('Novela');
    expect(screen.getByText(/Mostrando 3 libros de Novela/)).toBeInTheDocument();
  });

  test('usa el singular cuando hay un solo libro', async () => {
    getBooksByGenre.mockResolvedValue([booksFixture[0]]);
    renderWithProviders(<BookList genre="Novela" />);

    expect(await screen.findByText(/Mostrando 1 libro de Novela/)).toBeInTheDocument();
  });

  test('vuelve a consultar cuando cambia el género', async () => {
    getBooksByGenre.mockResolvedValue(booksFixture);
    const { rerender, store } = renderWithProviders(<BookList genre="Novela" />);
    await screen.findAllByTestId('book-card');

    rerender(<BookList genre="Historia" />);

    await screen.findAllByTestId('book-card');
    expect(getBooksByGenre).toHaveBeenCalledWith('Historia');
    expect(Object.keys(store.getState().books.byGenre)).toEqual(['Novela', 'Historia']);
  });

  test('muestra un mensaje cuando el género no tiene libros', async () => {
    getBooksByGenre.mockResolvedValue([]);
    renderWithProviders(<BookList genre="Poesía" />);

    expect(await screen.findByText('No hay libros en el género Poesía.')).toBeInTheDocument();
  });

  test('muestra el error y permite reintentar', async () => {
    getBooksByGenre.mockRejectedValueOnce(new Error('GraphQL caído')).mockResolvedValueOnce(booksFixture);
    renderWithProviders(<BookList genre="Novela" />);

    expect(await screen.findByRole('alert')).toHaveTextContent('GraphQL caído');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(await screen.findAllByTestId('book-card')).toHaveLength(3);
  });
});

describe('UsersPage (Redux + REST)', () => {
  test('carga y muestra los usuarios con sus préstamos', async () => {
    getUsersWithLoans.mockResolvedValue(usersFixture);
    renderWithProviders(<UsersPage />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando usuarios…');
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Javiera Morales')).toBeInTheDocument();
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
  });

  test('filtra por nombre sin distinguir mayúsculas', async () => {
    getUsersWithLoans.mockResolvedValue(usersFixture);
    renderWithProviders(<UsersPage />);
    await screen.findByText('Camila Rojas');

    await userEvent.type(screen.getByLabelText('Buscar usuario'), 'JAVI');

    expect(screen.queryByText('Camila Rojas')).not.toBeInTheDocument();
    expect(screen.getByText('Javiera Morales')).toBeInTheDocument();
  });

  test('avisa cuando la búsqueda no encuentra a nadie', async () => {
    getUsersWithLoans.mockResolvedValue(usersFixture);
    renderWithProviders(<UsersPage />);
    await screen.findByText('Camila Rojas');

    await userEvent.type(screen.getByLabelText('Buscar usuario'), 'zzz');

    expect(screen.getByText('No se encontraron usuarios.')).toBeInTheDocument();
  });

  test('muestra el error y permite reintentar', async () => {
    getUsersWithLoans.mockRejectedValueOnce(new Error('REST caído')).mockResolvedValueOnce(usersFixture);
    renderWithProviders(<UsersPage />);

    expect(await screen.findByRole('alert')).toHaveTextContent('REST caído');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
  });
});

describe('BooksPage (React Router + Redux)', () => {
  test('sin género en la URL selecciona el primero', async () => {
    getGenres.mockResolvedValue(genresFixture);
    getBooksByGenre.mockResolvedValue(booksFixture);
    renderBooksPage('/libros');

    expect(screen.getByRole('status')).toHaveTextContent('Cargando géneros…');
    expect(await screen.findByRole('button', { name: 'Ciencia ficción' })).toHaveAttribute('aria-pressed', 'true');
    await screen.findAllByTestId('book-card');
    expect(getBooksByGenre).toHaveBeenLastCalledWith('Ciencia ficción');
  });

  test('al elegir un género cambia la URL y consulta ese género', async () => {
    getGenres.mockResolvedValue(genresFixture);
    getBooksByGenre.mockResolvedValue(booksFixture);
    renderBooksPage('/libros');
    await screen.findAllByTestId('book-card');

    await userEvent.click(screen.getByRole('button', { name: 'Novela' }));

    expect(screen.getByTestId('path')).toHaveTextContent('/libros/Novela');
    expect(screen.getByRole('button', { name: 'Novela' })).toHaveAttribute('aria-pressed', 'true');
    await screen.findAllByTestId('book-card');
    expect(getBooksByGenre).toHaveBeenLastCalledWith('Novela');
  });

  test('el género de la URL (con tildes y espacios) se usa al entrar directo', async () => {
    getGenres.mockResolvedValue(genresFixture);
    getBooksByGenre.mockResolvedValue(booksFixture);
    renderBooksPage('/libros/Ciencia%20ficci%C3%B3n');

    expect(await screen.findByRole('button', { name: 'Ciencia ficción' })).toHaveAttribute('aria-pressed', 'true');
    await screen.findAllByTestId('book-card');
    expect(getBooksByGenre).toHaveBeenCalledWith('Ciencia ficción');
  });

  test('avisa si no hay géneros', async () => {
    getGenres.mockResolvedValue([]);
    renderBooksPage('/libros');

    expect(await screen.findByText('No hay géneros disponibles.')).toBeInTheDocument();
  });

  test('muestra el error de carga de géneros y permite reintentar', async () => {
    getGenres.mockRejectedValueOnce(new Error('sin géneros')).mockResolvedValueOnce(genresFixture);
    getBooksByGenre.mockResolvedValue(booksFixture);
    renderBooksPage('/libros');

    expect(await screen.findByRole('alert')).toHaveTextContent('sin géneros');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(await screen.findByRole('button', { name: 'Novela' })).toBeInTheDocument();
  });
});

describe('App (rutas)', () => {
  test('la ruta / redirige a /usuarios, sin login, y carga los usuarios', async () => {
    getUsersWithLoans.mockResolvedValue(usersFixture);
    renderWithProviders(
      <>
        <App />
        <LocationDisplay />
      </>,
      { route: '/' },
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Lecturas para Todos' })).toBeInTheDocument();
    expect(screen.getByTestId('path')).toHaveTextContent('/usuarios');
    expect(screen.getByRole('link', { name: 'Usuarios y préstamos' })).toHaveAttribute('aria-current', 'page');
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.queryByLabelText(/contraseña/i)).not.toBeInTheDocument();
  });

  test('una ruta desconocida redirige a /usuarios', async () => {
    getUsersWithLoans.mockResolvedValue(usersFixture);
    renderWithProviders(
      <>
        <App />
        <LocationDisplay />
      </>,
      { route: '/no-existe' },
    );

    expect(screen.getByTestId('path')).toHaveTextContent('/usuarios');
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
  });

  test('navega a libros por género y vuelve a usuarios reutilizando el estado de Redux', async () => {
    getUsersWithLoans.mockResolvedValue(usersFixture);
    getGenres.mockResolvedValue(genresFixture);
    getBooksByGenre.mockResolvedValue(booksFixture);
    renderWithProviders(<App />, { route: '/usuarios' });
    await screen.findByText('Camila Rojas');

    await userEvent.click(screen.getByRole('link', { name: 'Libros por género' }));
    expect(await screen.findByText('La casa de los espíritus')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: 'Usuarios y préstamos' }));
    expect(await screen.findByText('Javiera Morales')).toBeInTheDocument();
    expect(getUsersWithLoans).toHaveBeenCalledTimes(1);
  });

  test('entrar directo a /libros/Novela deja el género seleccionado', async () => {
    getGenres.mockResolvedValue(genresFixture);
    getBooksByGenre.mockResolvedValue(booksFixture);
    renderWithProviders(<App />, { route: '/libros/Novela' });

    expect(await screen.findByRole('button', { name: 'Novela' })).toHaveAttribute('aria-pressed', 'true');
    await screen.findAllByTestId('book-card');
    expect(getBooksByGenre).toHaveBeenCalledWith('Novela');
  });
});

import { createAppStore } from '../store';
import { toErrorMessage } from '../store/errors';
import { fetchUsers } from '../store/usersSlice';
import { fetchGenres, fetchBooksByGenre } from '../store/booksSlice';
import { getUsersWithLoans, getGenres, getBooksByGenre } from '../services/api';
import { usersFixture, genresFixture, booksFixture } from '../test/fixtures';

jest.mock('../services/api');

beforeEach(() => {
  jest.resetAllMocks();
});

describe('toErrorMessage', () => {
  test('usa el mensaje del error o uno genérico', () => {
    expect(toErrorMessage(new Error('boom'))).toBe('boom');
    expect(toErrorMessage(undefined)).toBe('Ocurrió un error inesperado.');
  });
});

describe('store de Redux', () => {
  test('estado inicial', () => {
    const state = createAppStore().getState();

    expect(state.users).toEqual({ items: [], status: 'idle', error: null });
    expect(state.books.genres).toEqual({ items: [], status: 'idle', error: null });
    expect(state.books.byGenre).toEqual({});
  });
});

describe('usersSlice', () => {
  test('carga usuarios: loading y luego succeeded', async () => {
    getUsersWithLoans.mockResolvedValue(usersFixture);
    const store = createAppStore();

    const promise = store.dispatch(fetchUsers());
    expect(store.getState().users.status).toBe('loading');
    await promise;

    expect(store.getState().users).toEqual({ items: usersFixture, status: 'succeeded', error: null });
  });

  test('guarda el error si la petición falla', async () => {
    getUsersWithLoans.mockRejectedValue(new Error('REST caído'));
    const store = createAppStore();

    await store.dispatch(fetchUsers());

    expect(store.getState().users.status).toBe('failed');
    expect(store.getState().users.error).toBe('REST caído');
  });

  test('no repite la petición mientras hay una en curso', async () => {
    getUsersWithLoans.mockResolvedValue(usersFixture);
    const store = createAppStore();

    const first = store.dispatch(fetchUsers());
    await store.dispatch(fetchUsers());
    await first;

    expect(getUsersWithLoans).toHaveBeenCalledTimes(1);
  });
});

describe('booksSlice', () => {
  test('carga géneros', async () => {
    getGenres.mockResolvedValue(genresFixture);
    const store = createAppStore();

    await store.dispatch(fetchGenres());

    expect(store.getState().books.genres).toEqual({ items: genresFixture, status: 'succeeded', error: null });
  });

  test('guarda el error si falla la carga de géneros', async () => {
    getGenres.mockRejectedValue(new Error('sin géneros'));
    const store = createAppStore();

    await store.dispatch(fetchGenres());

    expect(store.getState().books.genres.status).toBe('failed');
    expect(store.getState().books.genres.error).toBe('sin géneros');
  });

  test('no repite la carga de géneros mientras hay una en curso', async () => {
    getGenres.mockResolvedValue(genresFixture);
    const store = createAppStore();

    const first = store.dispatch(fetchGenres());
    await store.dispatch(fetchGenres());
    await first;

    expect(getGenres).toHaveBeenCalledTimes(1);
  });

  test('carga los libros de un género por separado', async () => {
    getBooksByGenre.mockResolvedValue(booksFixture);
    const store = createAppStore();

    const promise = store.dispatch(fetchBooksByGenre('Novela'));
    expect(store.getState().books.byGenre.Novela.status).toBe('loading');
    await promise;

    expect(getBooksByGenre).toHaveBeenCalledWith('Novela');
    expect(store.getState().books.byGenre.Novela).toEqual({ items: booksFixture, status: 'succeeded', error: null });
    expect(store.getState().books.byGenre.Historia).toBeUndefined();
  });

  test('guarda el error de un género si GraphQL falla', async () => {
    getBooksByGenre.mockRejectedValue(new Error('GraphQL caído'));
    const store = createAppStore();

    await store.dispatch(fetchBooksByGenre('Novela'));

    expect(store.getState().books.byGenre.Novela).toEqual({ items: [], status: 'failed', error: 'GraphQL caído' });
  });

  test('no repite la consulta de un género mientras hay una en curso', async () => {
    getBooksByGenre.mockResolvedValue(booksFixture);
    const store = createAppStore();

    const first = store.dispatch(fetchBooksByGenre('Novela'));
    await store.dispatch(fetchBooksByGenre('Novela'));
    await first;

    expect(getBooksByGenre).toHaveBeenCalledTimes(1);
  });
});

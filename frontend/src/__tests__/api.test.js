import { getUsersWithLoans, getGenres, getBooksByGenre } from '../services/api';
import { usersFixture, genresFixture, booksFixture } from '../test/fixtures';

const okResponse = (body) => ({ ok: true, status: 200, json: async () => body });

beforeEach(() => {
  global.fetch = jest.fn();
});

describe('servicios REST', () => {
  test('getUsersWithLoans consulta GET /api/users', async () => {
    fetch.mockResolvedValue(okResponse(usersFixture));

    await expect(getUsersWithLoans()).resolves.toEqual(usersFixture);
    expect(fetch.mock.calls[0][0]).toBe('/api/users');
  });

  test('getGenres consulta GET /api/genres', async () => {
    fetch.mockResolvedValue(okResponse(genresFixture));

    await expect(getGenres()).resolves.toEqual(genresFixture);
    expect(fetch.mock.calls[0][0]).toBe('/api/genres');
  });

  test('lanza un error si el servidor responde con un código HTTP de error', async () => {
    fetch.mockResolvedValue({ ok: false, status: 500, json: async () => ({}) });

    await expect(getUsersWithLoans()).rejects.toThrow('error 500');
  });

  test('lanza un error si no hay conexión con el servidor', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(getGenres()).rejects.toThrow('No se pudo conectar con el servidor.');
  });
});

describe('servicio GraphQL', () => {
  test('getBooksByGenre envía la consulta por POST con género y límite de 10', async () => {
    fetch.mockResolvedValue(okResponse({ data: { booksByGenre: booksFixture } }));

    const books = await getBooksByGenre('Novela');

    expect(books).toEqual(booksFixture);
    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe('/graphql');
    expect(options.method).toBe('POST');
    const body = JSON.parse(options.body);
    expect(body.query).toContain('booksByGenre');
    expect(body.variables).toEqual({ genre: 'Novela', limit: 10 });
  });

  test('lanza el mensaje del primer error devuelto por GraphQL', async () => {
    fetch.mockResolvedValue(okResponse({ errors: [{ message: 'Género inválido' }] }));

    await expect(getBooksByGenre('X')).rejects.toThrow('Género inválido');
  });
});

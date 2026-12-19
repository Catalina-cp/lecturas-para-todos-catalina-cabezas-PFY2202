// Requiere el backend mock (puerto 4000) y el frontend (puerto 5173) en ejecución.
describe('Libros por género (GraphQL)', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/genres').as('getGenres');
    cy.intercept('POST', '/graphql').as('graphql');
    cy.visit('/');
    cy.get('[data-testid="tab-libros"]').click();
  });

  it('carga los géneros por REST y los libros del primer género por GraphQL', () => {
    cy.wait('@getGenres').its('response.statusCode').should('eq', 200);
    cy.get('[role="group"][aria-label="Filtrar por género"] button').should('have.length', 5);
    cy.contains('button', 'Ciencia ficción').should('have.attr', 'aria-pressed', 'true');

    cy.wait('@graphql').then(({ request, response }) => {
      expect(request.body.variables).to.deep.equal({ genre: 'Ciencia ficción', limit: 10 });
      expect(response.body.data.booksByGenre.length).to.be.greaterThan(0);
    });
    cy.get('[data-testid="book-card"]').should('have.length', 8);
  });

  it('muestra como máximo 10 libros por género', () => {
    cy.contains('button', 'Novela').click();

    cy.get('[data-testid="book-card"]').should('have.length', 10);
    cy.contains('Mostrando 10 libros de Novela').should('be.visible');
  });

  it('muestra copias prestadas/disponibles y los usuarios que tienen copias prestadas', () => {
    cy.contains('button', 'Novela').click();

    cy.contains('[data-testid="book-card"]', 'Cien años de soledad').within(() => {
      cy.contains('Gabriel García Márquez');
      cy.contains(/ISBN: 978-956-/);
      cy.contains('Total: 3');
      cy.contains('Prestadas: 3');
      cy.contains('Disponibles: 0');
      cy.contains('Camila Rojas');
      cy.contains('Matías González');
      cy.contains('Sebastián Soto');
      cy.contains('Desde 10-12-2026 hasta 24-12-2026');
    });
  });

  it('indica cuando un libro no tiene copias prestadas', () => {
    cy.contains('button', 'Novela').click();

    cy.contains('[data-testid="book-card"]', 'Rayuela').within(() => {
      cy.contains('Prestadas: 0');
      cy.contains('Disponibles: 2');
      cy.contains('Sin copias prestadas actualmente.');
    });
  });

  it('cambia de género y vuelve a consultar GraphQL', () => {
    cy.contains('button', 'Misterio').click();

    cy.wait('@graphql');
    cy.contains('button', 'Misterio').should('have.attr', 'aria-pressed', 'true');
    cy.contains('[data-testid="book-card"]', 'Asesinato en el Orient Express').should('be.visible');
    cy.get('[data-testid="book-card"]').should('have.length', 6);
  });

  it('muestra un error y permite reintentar si GraphQL falla', () => {
    cy.intercept('POST', '/graphql', { statusCode: 500, body: {} }).as('graphqlError');
    cy.contains('button', 'Fantasía').click();
    cy.get('[role="alert"]').should('contain', 'error 500');

    cy.intercept('POST', '/graphql', (req) => req.continue()).as('graphqlOk');
    cy.contains('button', 'Reintentar').click();
    cy.get('[data-testid="book-card"]').should('have.length', 7);
  });
});

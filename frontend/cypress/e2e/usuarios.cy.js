// Requiere el backend mock (puerto 4000) y el frontend (puerto 5173) en ejecución.
describe('Usuarios y libros prestados (REST)', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/users').as('getUsers');
    cy.visit('/');
  });

  it('entra directo a la página principal, sin login, y consulta el backend por REST', () => {
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
    cy.get('input[type="password"]').should('not.exist');

    cy.wait('@getUsers').its('response.statusCode').should('eq', 200);
    cy.get('[data-testid="user-card"]').should('have.length', 8);
  });

  it('muestra por cada préstamo el libro (título, autor, ISBN) y las fechas', () => {
    cy.contains('[data-testid="user-card"]', 'Camila Rojas').within(() => {
      cy.contains('camila.rojas@example.com');
      cy.contains('2 préstamos activos');
      cy.contains('[data-testid="loan-item"]', 'Cien años de soledad').within(() => {
        cy.contains('Gabriel García Márquez');
        cy.contains(/ISBN: 978-956-/);
        cy.contains('Préstamo: 10-12-2026');
        cy.contains('Devolución prevista: 24-12-2026');
        cy.contains('Prestado');
      });
      cy.contains('[data-testid="loan-item"]', 'Sapiens').within(() => {
        cy.contains('Devuelto el: 19-11-2026');
        cy.contains('Devuelto');
      });
    });
  });

  it('indica cuando un usuario no tiene préstamos', () => {
    cy.contains('[data-testid="user-card"]', 'Javiera Morales').contains('Sin préstamos registrados.');
  });

  it('filtra usuarios por nombre', () => {
    cy.get('#user-search').type('nicol');
    cy.get('[data-testid="user-card"]').should('have.length', 1).and('contain', 'Nicolás Araya');
  });

  it('avisa cuando la búsqueda no tiene resultados', () => {
    cy.get('#user-search').type('zzzz');
    cy.contains('No se encontraron usuarios.').should('be.visible');
  });

  it('muestra un error y permite reintentar si el servidor falla', () => {
    cy.intercept('GET', '/api/users', { statusCode: 500, body: {} }).as('usersError');
    cy.visit('/');
    cy.get('[role="alert"]').should('contain', 'error 500');

    cy.intercept('GET', '/api/users', (req) => req.continue()).as('usersOk');
    cy.contains('button', 'Reintentar').click();
    cy.get('[data-testid="user-card"]').should('have.length', 8);
  });
});

describe('Navegación (React Router)', () => {
  it('la ruta / redirige a /usuarios', () => {
    cy.visit('/');
    cy.location('pathname').should('eq', '/usuarios');
    cy.get('[data-testid="tab-usuarios"]').should('have.attr', 'aria-current', 'page');
  });

  it('permite ir y volver entre Usuarios y préstamos / Libros por género', () => {
    cy.visit('/');
    cy.get('[data-testid="user-card"]').should('have.length.greaterThan', 0);

    cy.get('[data-testid="tab-libros"]').click();
    cy.location('pathname').should('eq', '/libros');
    cy.get('[data-testid="tab-libros"]').should('have.attr', 'aria-current', 'page');
    cy.get('[data-testid="book-card"]').should('have.length.greaterThan', 0);

    cy.get('[data-testid="tab-usuarios"]').click();
    cy.location('pathname').should('eq', '/usuarios');
    cy.contains('[data-testid="user-card"]', 'Camila Rojas').should('be.visible');
  });

  it('al elegir un género la URL incluye el género', () => {
    cy.visit('/libros');
    cy.contains('button', 'Misterio').click();
    cy.location('pathname').should('eq', '/libros/Misterio');
  });

  it('se puede entrar directo a la URL de un género', () => {
    cy.visit('/libros/Historia');
    cy.contains('button', 'Historia').should('have.attr', 'aria-pressed', 'true');
    cy.get('[data-testid="book-card"]').should('have.length', 6);
  });

  it('una ruta desconocida redirige a /usuarios', () => {
    cy.visit('/esta-ruta-no-existe');
    cy.location('pathname').should('eq', '/usuarios');
    cy.get('[data-testid="user-card"]').should('have.length.greaterThan', 0);
  });
});

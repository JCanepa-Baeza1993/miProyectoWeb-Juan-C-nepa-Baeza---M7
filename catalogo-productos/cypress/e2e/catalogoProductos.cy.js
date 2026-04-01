describe('Catálogo de productos', () => {

  it('carga productos y permite filtrarlos por categoría', () => {

    cy.visit('http://localhost:8080')

    cy.get('.card', { timeout: 10000 }).should('exist')

    // verificar que existe el filtro
    cy.get('.v-select').should('exist')

    // abrir el select
    cy.get('.v-select').click()

    // seleccionar categoría
    cy.contains("men's clothing").click()

    // verificar que siguen existiendo productos
    cy.get('.card').should('exist')

  })

})
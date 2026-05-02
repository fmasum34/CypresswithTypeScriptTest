/// <reference types="cypress" />

it('typescriptstest', function(){
    cy.visit('https://www.google.com/')
    cy.get('[name="q"]').type('automation step by step').type('{enter}')
    
})
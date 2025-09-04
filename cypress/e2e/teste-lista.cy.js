describe('Lista de tarefas', () => {
  it('Deve entrar na conta fake', () => {
    cy.visit('https://forumjogos.com.br/login')
    
    cy.get('#login-account-name').type('contafakekk3332')
    cy.get('#login-account-password').type('Teh_0504')
    cy.get('#login-button').click()
   
 

  })

  it('não Deve adicionar uma tarefa sem nome', () => {

    cy.visit('https://forumjogos.com.br/login')
    cy.get('#login-account-name').type('contafakekk3332')

    cy.get('#login-account-password').type('Teh_0786')

    cy.get('#login-button').click()

    cy.contains("Usuário(a), e-mail ou senha incorreta").should("be.visible")
  })
})
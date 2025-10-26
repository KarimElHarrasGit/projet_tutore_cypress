class UserListPage {

    locators = {
        menu: '#adminConfig',
        linkUtilisateurs: 'a[href="/admin/utilisateur"]',
        buttonConnexion: '//button[@class="btn btn-primary"]',
        linkNouveauCompte: 'a[href="/admin/addUser"]',
        linkUserList: 'a[href="/admin/userList"]'
    }

    activateAccount = (username) => {
        cy.contains('tr', username).should('be.visible');        
        cy.contains('tr', username).find('mat-icon').contains('Approuver').click();
        cy.contains('tr', username).contains('mat-icon', 'Bloquer').should('exist');  
    }

    deactivateAccount = (username) => {
        cy.contains('tr', username).should('be.visible');
        cy.contains('tr', username).find('mat-icon').contains('Bloquer').click();
        cy.contains('tr', username).contains('mat-icon', 'Approuver').should('exist');  
    }

    deleteAccount = (username) => {
        cy.contains('tr', username).should('be.visible');
        cy.contains('tr', username).find('mat-icon').contains('Supprimer').click();
        cy.contains('tr', username).should('not.exist');
    }
    
}
 
export default new UserListPage();
class HomePage {

    locators = {
        menu: '#adminConfig',
        linkUtilisateurs: 'a[href="/admin/utilisateur"]',
        buttonConnexion: '//button[@class="btn btn-primary"]',
        buttonDeconnexion: '.dropdown-menu.show button',
        buttonBienvenue: '#dropdownMenu2',
        linkNouveauCompte: 'a[href="/admin/addUser"]',
        linkUserList: 'a[href="/admin/userList"]'
    }

    navigateToRegistrationPage = () => {
        cy.get(this.locators.menu).click()
        cy.get(this.locators.linkUtilisateurs).click()
        cy.get(this.locators.linkNouveauCompte).click()
    }

    navigateToUserListPage = () => {
        cy.get(this.locators.menu).click()
        cy.get(this.locators.linkUtilisateurs).click()
        cy.get(this.locators.linkUserList).click()
    }
   
    verifyUserIsLoggedIn = (message) => {
        cy.get(this.locators.buttonBienvenue).should('contain', message)
    }
  
    signOut = () => {
        cy.get(this.locators.buttonBienvenue).click()
        cy.get(this.locators.buttonDeconnexion).click()
    }
}
 
export default new HomePage();
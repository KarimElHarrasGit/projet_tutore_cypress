class LoginPage {

    locators = {
        inputUsername: '//input[@formcontrolname="username"]',
        inputPassword: '//input[@formcontrolname="password"]',
        buttonConnexion: '//button[@class="btn btn-primary"]',
        linkRegister: 'a[href="/register"]',
        popUpError: 'div[role="alertdialog"]',
        selectLangue: '//div[@class="login-form"]/select' 

    }

    selectApplicationLanguage = (language) => {
        if (language === 'Français (France)') {
            cy.getByXpath(this.locators.selectLangue).select(language).should('have.value', 'fr')    
        }    
    }

    signIn = (username, password) => {
        cy.getByXpath(this.locators.inputUsername).clear().type(username).should('have.value', username)
        cy.getByXpath(this.locators.inputPassword).should('have.attr', 'type', 'password').clear().type(password, { log: false })
        cy.getByXpath(this.locators.buttonConnexion).click()
    }
   
    verifyMessageInPopupError = (message) => {
        cy.get(this.locators.popUpError)
            .invoke('attr', 'aria-label')
            .should('eq', message)
    }
  
    navigateToRegistrationPage = () => {
        cy.get(this.locators.linkRegister).click()
    }
}
 
export default new LoginPage();
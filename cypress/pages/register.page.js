class RegisterPage {
 
    locators = {
        radioTypeParticulier: '[type="radio"][value="1"]',
        radioTypeProfessionnel: '[type="radio"][value="0"]',
        inputPrenom: '//input[@formcontrolname="nom"]',
        inputNom: '//input[@formcontrolname="prenom"]',
        inputDateNaissance: '//input[@formcontrolname="dateNaissance"]',
        inputAdresse: '//input[@formcontrolname="adresse"]',
        selectPays: '//select[@formcontrolname="currentPays"]',
        selectVille: '//select[@formcontrolname="ville"]',
        inputCp: '//input[@formcontrolname="codePostal"]',
        inputPassport: '//input[@formcontrolname="passport"]',
        inputCin: '//input[@formcontrolname="cin"]',
        inputUsername: '//input[@formcontrolname="username"]',
        inputTel: '//input[@formcontrolname="tel"]',
        inputPassword: '//input[@formcontrolname="password"]',
        inputConfirmPassword: '//input[@formcontrolname="confirmPassword"]',
        
        inputNomConjoint: '//input[@formcontrolname="nomConjoint"]',
        inputPrenomConjoint: '//input[@formcontrolname="prenomConjoint"]',
        inputDateNaissanceConjoint: '//input[@formcontrolname="dateNaissanceConjoint"]',
        
        selectRaisonSociale: '//select[@formcontrolname="raisonSociale"]',
        inputSiret: '//input[@formcontrolname="siret"]',
        selectNombreSalarie: '//select[@formcontrolname="nombreSalarie"]',
        
        checkboxRoleAdmin: 'input[type="checkbox"]',

        buttonValider: '//button[@class="btn btn-primary"]',

        linkLogin: 'a[href="/login"]'
    }

    fillCommonFields = (nom, prenom, dateNaissance, adresse, pays, ville, cp, passport, cin, username, tel, password, confirmPassword) => {

        cy.getByXpath(this.locators.inputNom).clear().type(nom).should('have.value', nom)
        cy.getByXpath(this.locators.inputPrenom).clear().type(prenom).should('have.value', prenom)
        cy.getByXpath(this.locators.inputDateNaissance).clear().type(dateNaissance).should('have.value', dateNaissance)
        cy.getByXpath(this.locators.inputAdresse).clear().type(adresse).should('have.value', adresse)
        cy.getByXpath(this.locators.selectPays).select(pays).should('have.value', '0: Object')
        cy.getByXpath(this.locators.selectVille).select(ville).should('have.value', '2: Object')
        cy.getByXpath(this.locators.inputCp).clear().type(cp).should('have.value', cp)
        cy.getByXpath(this.locators.inputPassport).clear().type(passport).should('have.value', passport)
        cy.getByXpath(this.locators.inputCin).clear().type(cin).should('have.value', cin)
        cy.getByXpath(this.locators.inputUsername).clear().type(username).should('have.value', username)
        cy.getByXpath(this.locators.inputTel).clear().type(tel).should('have.value', tel)
        cy.getByXpath(this.locators.inputPassword).should('have.attr', 'type', 'password').clear().type(password, { log: false }).should('have.value', password)
        cy.getByXpath(this.locators.inputConfirmPassword).should('have.attr', 'type', 'password').clear().type(confirmPassword, { log: false }).should('have.value', confirmPassword)

    }

    createProAccount = (nom, prenom, dateNaissance, adresse, pays, ville, cp, passport, cin, username, tel, password, confirmPassword, raisonSociale, siret, nombreSalarie, isAdmin ) => {
        
        cy.get(this.locators.radioTypeProfessionnel).check().should('be.checked')
        this.fillCommonFields(nom, prenom, dateNaissance, adresse, pays, ville, cp, passport, cin, username, tel, password, confirmPassword)
        cy.getByXpath(this.locators.selectRaisonSociale).select(raisonSociale).should('have.value', raisonSociale)
        cy.getByXpath(this.locators.inputSiret).clear().type(siret).should('have.value', siret)
        cy.getByXpath(this.locators.selectNombreSalarie).select(nombreSalarie).should('have.value', '100')
        
        if (isAdmin) {
            cy.contains('label', 'Role Admin').parent().find(this.locators.checkboxRoleAdmin).check().should('be.checked')
        }

        cy.getByXpath(this.locators.buttonValider).click()
    }

    createPartAccount = (nom, prenom, dateNaissance, adresse, pays, ville, cp, passport, cin, username, tel, password, confirmPassword, isAdmin ) => {
        
        cy.get(this.locators.radioTypeParticulier).check().should('be.checked')
        this.fillCommonFields(nom, prenom, dateNaissance, adresse, pays, ville, cp, passport, cin, username, tel, password, confirmPassword)
        
        if (isAdmin) {
            cy.contains('label', 'Role Admin').parent().find(this.locators.checkboxRoleAdmin).check().should('be.checked')
        }

        cy.getByXpath(this.locators.buttonValider).click()
    }

    navigateToLoginPage = () => {
        cy.get(this.locators.linkLogin).click()
    }
}
 
export default new RegisterPage();
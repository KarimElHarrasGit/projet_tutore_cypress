import register from '../../../../pages/register.page'
import login from '../../../../pages/login.page'
import home from '../../../../pages/home.page'
import userList from '../../../../pages/userList.page'

describe('Gestion du compte particulier ayant le role admin - Environnement OK', () => {

    let donneesCompte
    let emailGenere
    let donneesCompteAdmin
    let messages

    before(() => {
        Cypress.config('baseUrl', Cypress.env('envOkUrl'))
        cy.fixture('donnees_compte_particulier').then((data) => {
            donneesCompte = data
        })

        cy.fixture('identifiants_admin').then((data) => {
            donneesCompteAdmin = data
        })
        cy.fixture('messages_fr').then((data) => {
            messages = data
        })

        const timestamp = Date.now()
        emailGenere = `testpartadmin_${timestamp}@example.com`
        cy.log(`**Email généré:** ${emailGenere}`)
        Cypress.env('emailPartAdminGenere', emailGenere)

    })

    beforeEach(() => {
        cy.visit("/")
        login.selectApplicationLanguage(messages.intitule_select_langue_fr)
    })
    
    it("Création d'un compte particulier ayant le role admin en remplissant que les champs obligatoires - cas nominal", () => {
        
        const email = Cypress.env('emailPartAdminGenere')
        
        login.signIn(donneesCompteAdmin.username, donneesCompteAdmin.password)
        let messageBienvenue = `${messages.prefixe_bienvenue} ${donneesCompteAdmin.firstname} ${donneesCompteAdmin.lastname}`        
        home.verifyUserIsLoggedIn(messageBienvenue)
        home.navigateToRegistrationPage()
        
        register.createPartAccount(donneesCompte.nom, donneesCompte.prenom, donneesCompte.dateNaissance, donneesCompte.adresse, donneesCompte.pays, donneesCompte.ville, donneesCompte.codePostal, donneesCompte.passport, donneesCompte.cin, email, donneesCompte.tel, donneesCompte.password, donneesCompte.confirmPassword, true)
        home.signOut()
        login.signIn(email, donneesCompte.password)
        messageBienvenue = `${messages.prefixe_bienvenue} ${donneesCompte.nom} ${donneesCompte.prenom}`
        home.verifyUserIsLoggedIn(messageBienvenue)
        home.signOut()
    })

    it("Blocage d'un compte particulier ayant le role admin - cas nominal", () => {
        login.signIn(donneesCompteAdmin.username, donneesCompteAdmin.password)
        const messageBienvenue = `${messages.prefixe_bienvenue} ${donneesCompteAdmin.firstname} ${donneesCompteAdmin.lastname}`        
        home.verifyUserIsLoggedIn(messageBienvenue)
        home.navigateToUserListPage()
        const email = Cypress.env('emailPartAdminGenere')
        userList.deactivateAccount(email)
        home.signOut()
        login.signIn(email, donneesCompte.password)
        login.verifyMessageInPopupError(messages.message_compte_bloque)
    })

    it("Activation d'un compte particulier ayant le role admin - cas nominal", () => {
        login.signIn(donneesCompteAdmin.username, donneesCompteAdmin.password)
        let messageBienvenue = `${messages.prefixe_bienvenue} ${donneesCompteAdmin.firstname} ${donneesCompteAdmin.lastname}`        
        home.verifyUserIsLoggedIn(messageBienvenue)
        home.navigateToUserListPage()
        const email = Cypress.env('emailPartAdminGenere')
        userList.activateAccount(email)
        home.signOut()
        login.signIn(email, donneesCompte.password)
        messageBienvenue = `${messages.prefixe_bienvenue} ${donneesCompte.nom} ${donneesCompte.prenom}`
        home.verifyUserIsLoggedIn(messageBienvenue)
        home.signOut()
    })

    it("Suppression d'un compte particulier ayant le role admin - cas nominal", () => {
        login.signIn(donneesCompteAdmin.username, donneesCompteAdmin.password)
        const messageBienvenue = `${messages.prefixe_bienvenue} ${donneesCompteAdmin.firstname} ${donneesCompteAdmin.lastname}`        
        home.verifyUserIsLoggedIn(messageBienvenue)
        home.navigateToUserListPage()
        const email = Cypress.env('emailPartAdminGenere')
        userList.deleteAccount(email)
        home.signOut()
        login.signIn(email, donneesCompte.password)
        login.verifyMessageInPopupError(messages.message_identifiants_invalide)
    })

}) 
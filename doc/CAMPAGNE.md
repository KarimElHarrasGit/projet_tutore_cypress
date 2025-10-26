# Rapport Execution Environnement OK :

<img src="../cypress/reports/Gestion du compte particulier.png" width="400">
<img src="../cypress/reports/Gestion du compte professionnel.png" width="400">
<img src="../cypress/reports/Gestion du compte particulier ayant le role admin.png" width="400">
<img src="../cypress/reports/Gestion du compte professionnel ayant le role admin.png" width="400">



# Rapport Execution Environnement KO :
<img src="../cypress/reports/Gestion du compte particulier KO.png" width="400">
<img src="../cypress/reports/Gestion du compte professionnel KO.png" width="400">
<img src="../cypress/reports/Gestion du compte particulier ayant le role admin KO.png" width="400">
<img src="../cypress/reports/Gestion du compte professionnel ayant le role admin KO.png" width="400">


---

## Pour ouvrir les Rapports Détaillé

1. Naviguer vers le dossier `cypress/reports/`

2. Telecharger :
   - `Rapport-Execution-Environnement-OK.html` pour l'environnement OK
   - `Rapport-Execution-Environnement-KO.html` pour l'environnement KO

3. Double-cliquer sur le rapport.html telechargé pour l'ouvrir dans votre navigateur

---

## Anomalies
- [Anomalie 1](Fiche_anomalie_1.md)
- [Anomalie 2](Fiche_anomalie_2.md)

## Résumé :
Dans l'environnement KO, la création de compte pour chaque type d'utilisateur (particulier, professionnel, administrateur) ne fonctionne pas en raison d'erreurs bloquantes (cf. anomalie 1, anomalie 2).

Les tests d'activation, de blocage et de suppression de compte échouent en raison de l'instabilité de la liste des utilisateurs. Lorsqu'un identifiant utilisateur est récupéré depuis la page de liste des utilisateurs puis codé en dur dans les trois tests, Cypress ne parvient plus à retrouver cet identifiant dans cette même page lors de l'exécution des tests.


Dans l'environnement OK, tous les tests fonctionnent correctement :
Pour chaque type de compte (particulier, professionnel, administrateur) :
- Créer le compte : OK
- Activer le compte : OK
- Bloquer le compte : OK
- Supprimer le compte : OK
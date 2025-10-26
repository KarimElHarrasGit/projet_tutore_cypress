## Informations générales

- Date de création: 09/10/2025
- Rapporteur: Karim EL HARRAS
- Environnement: KO
- Page concernée: création d'un nouveau compte
- Gravité: Bloquante
- Scénario de test: Création d'un compte particulier en remplissant que les champs obligatoires - cas nominal

## Description de l'anomalie:

Échec lors de la création d'un compte particulier dans le cas nominal à cause du controle du mot de passe.

## Étapes pour reproduire:

1    Accéder à la page de création de compte particulier

2    Remplir les champs obligatoires, pour le champ "Nouveau mot de passe *", saisir "fez553zefvez" 

3    Soumettre le formulaire

4    Le message d'erreur s'affiche sous le champ "Nouveau mot de passe *" : "le mot de passe doit contenir des lettres et des chiffres et un minimum de 8 caractères" meme si le mot de passe fourni respecte les regles décrite dans le message d'erreur

## Résultat attendu

Aucun message d'erreur ne doit etre affiche pour un mot de passe qui respecte la regle "le mot de passe doit contenir des lettres et des chiffres et un minimum de 8 caractères" et la création du compte devrait réussir

## Résultat obtenu

La création du compte échoue.

## Capture d'écran: 
<img src="erreur_mot_de_passe.png" width="600">
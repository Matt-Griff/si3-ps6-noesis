Scénarios de tests 


La configuration du profil d'un utilisateur a été jugé comme l'une de nos features les plus importantes car elle permet d'adapter l'expérience de jeu en fonction du stade de la maladie de l'accueilli. Afin de tester cette fonctionnalité, nous avons mis au point un scénario. Celui-ci permet depuis la page de selection des profils d'aller sur la configuration d'un utilisateur, de modifier chacun de ses champs puis de sauvegarder, enfin on retourne sur la page de selections afin de revenir sur la configuration de ce même utilisateur afin de s'assurer que la modification a bien été sauvegardé pour l'ensemble des champs.


# Scénario de test : Statistiques d'un accueilli

La visualisation des statistiques d'un accueilli sur ses performances lors des quiz est également une fonctionnnalité importante dans le cadre du Persona d'un accompagnant. Nous avons donc mis en place un scénario de test qui permet de vérifier que les statistiques sont, dans un premier temps, bien affichées sur la page de statistiques d'un accueilli en particulier, puis que ces dernières se mettent à jour en fonction des quiz joués par l'accueilli.

Le premier test de scénario s'assure de l'affichage correct de chaque composant de la page de statistiques, c'est-à-dire : 
- Le profil de l'accueilli, avec son nom, prénom, date de naissance et photo et un rappel de sa configuration personnalisée.
- Le graphique des performances de l'accueilli
- Le tableau représentant l'historique des quiz joués.

On ne vérifie pas que des données soient présentes puisqu'il est possible qu'un accueilli n'ait pas encore joué de quiz.

Le second test commence d'abord par jouer au premier quiz de la liste, il comporte 2 questions, le but ici va être de vérifier que les données récupérées à la fin de ce dernier seront exactes.
La première question sera répondue correctement, la seconde question sera répondue incorrectement.
Ensuite, on va bien vérifier que le score de l'accueilli sur le dernier quiz joué est bien de 50% et qu'un nouveau point a été ajouté dans le graphique des performances de l'accueilli.
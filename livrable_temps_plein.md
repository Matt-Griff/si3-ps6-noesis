# Noèsis

## Partie Tests End-to-End

Noèsis est une application de quiz adaptatif spécialement conçue pour les personnes atteintes de la maladie d’Alzheimer.

Avant de procéder aux phases de test, nous avons tout d’abord identifié ce qui était important dans notre application. Pour ce faire, nous avons défini trois critères fondamentaux qui orientent notre démarche de conception centrée sur l’utilisateur :

1. Le bien être de l'acceuilli \
L’objectif principal de Noèsis est d’offrir une expérience positive, rassurante et valorisante pour les personnes atteintes de la maladie d’Alzheimer. Le contenu, l'ergonomie et les interactions de l’application sont pensés pour éviter toute source de stress ou de frustration. 

2. Adaptabilité de l'application en fonction de la maladie \
 L’application doit donc pouvoir s’ajuster dynamiquement aux capacités cognitives de l’utilisateur. Noèsis utilise un système d'adaptation de quiz en fonction de la configuration du profil connecté. Ce critère mesure la capacité de l’application à rester pertinente et accessible tout au long de l’évolution de la maladie.

3. La suivi de la maladie \
Enfin, Noèsis a pour objectif de fournir un outil de suivi continu destiné aux psychologues et aux professionnels de l'acceuil de jour. L’application enregistre plusieurs indicateurs de performance et de comportement, tels que :

    - le score obtenu aux quiz,
    - le temps de réponse moyen,
    - le taux d’utilisation des indices,
    - le nombre moyen d’essais par question

    Ces indicateurs permettent l’observation des trajectoires cognitives, qu’elles témoignent d’un maintien des fonctions ou d’un déclin. Ce suivi, offre un complément d'information utile pour affiner l’évaluation clinique et adapter l’accompagnement thérapeutique.

Apres avoir défini nos 3 critères nous avons lister chacune de nos fonctionalités en fonction de celles ci afin de les classer en fonction de leur importance.

|                                                | Bien être | Adaptabilité à la maladie | Suivi de la maladie | Total |
| ---------------------------------------------- | --------- | ------------------------- | ------------------- | ----- |
| Quiz adaptatif en fonction de la configuration | 9         | 9                         | 8                   | 26    |
| Jouer un quiz                                  | 9         | 9                         | 6                   | 24    |
| Statistiques                                   | 7         | 8                         | 9                   | 24    |
| Modifier la configuration d’un utilisateur     | 5         | 9                         | 6                   | 20    |
| Créer un utilisateur                           | 4         | 6                         | 6                   | 16    |
| Se connecter en tant qu’accueilli              | 3         | 7                         | 4                   | 14    |
| Créer un quiz                                  | 5         | 4                         | 2                   | 11    |
| Modifier un quiz                               | 4         | 4                         | 2                   | 10    |
| Supprimer un quiz                              | 1         | 1                         | 2                   | 4     |
| Supprimer un utilisateur                       | 1         | 1                         | 1                   | 3     |


# Scénarios de tests 

## Creation d'un utilisateur

La configuration du profil d'un utilisateur a été jugé comme l'une de nos features les plus importantes car elle permet d'adapter l'expérience de jeu en fonction du stade de la maladie de l'accueilli. Afin de tester cette fonctionnalité, nous avons mis au point un scénario. Celui-ci permet depuis la page de selection des profils d'aller sur la configuration d'un utilisateur, de modifier chacun de ses champs puis de sauvegarder, enfin on retourne sur la page de selections afin de revenir sur la configuration de ce même utilisateur afin de s'assurer que la modification a bien été sauvegardé pour l'ensemble des champs.

## Statistiques d'un accueilli

La visualisation des statistiques d'un accueilli sur ses performances lors des quiz est également une fonctionnnalité importante dans le cadre du Persona d'un accompagnant. Nous avons donc mis en place un scénario de test qui permet de vérifier que les statistiques sont, dans un premier temps, bien affichées sur la page de statistiques d'un accueilli en particulier, puis que ces dernières se mettent à jour en fonction des quiz joués par l'accueilli.

Le premier test de scénario s'assure de l'affichage correct de chaque composant de la page de statistiques, c'est-à-dire : 
- Le profil de l'accueilli, avec son nom, prénom, date de naissance et photo et un rappel de sa configuration personnalisée.
- Le graphique des performances de l'accueilli
- Le tableau représentant l'historique des quiz joués.

On ne vérifie pas que des données soient présentes puisqu'il est possible qu'un accueilli n'ait pas encore joué de quiz.

Le second test commence d'abord par jouer au premier quiz de la liste, il comporte 2 questions, le but ici va être de vérifier que les données récupérées à la fin de ce dernier seront exactes.
La première question sera répondue correctement, la seconde question sera répondue incorrectement.
Ensuite, on va bien vérifier que le score de l'accueilli sur le dernier quiz joué est bien de 50% et qu'un nouveau point a été ajouté dans le graphique des performances de l'accueilli.
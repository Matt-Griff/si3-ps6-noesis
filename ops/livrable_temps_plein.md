# Noésis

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


## Scénarios de tests 

### 1er scénario vérfication adapatabilité du jeu selon la configuration de l'accueilli

Pour ce premier scénario nous testons tout dabord la création d'un nouveau profil accueilli. Puis une configuration précise lui sera enregsitrée (avec l'ensemble des champs paramètrables activés). L'objectif ici va être dans un seocnd temps de jouer à un quiz simple et de vérifier que l'ensemble des paramètres sont bien pris en compte pour adapter l'affichage des éléments du jeu comme la taille des textes, la taille des images, les temps d'apparitions de l'indice et du texte d'encouragement. La modale de confirmation avant de valider sa réponse...
Ce scénario est essentiel puisque qu'il teste 3 des 4 fonctionnalités jugeés les plus primordiales selon nos critères.

### 2e scénario vérifier les statistiques après une partie

Tout dabord dans ce scénario on s'assure de la conformité de la page des statistiques avant même de jouer à un quiz. On test l'ensemble des éléments de la page à commencer si on est bien sur la page correspondante de l'accueilli sélectionné, puis on vérifie l'existence du graphique et de l'historique récapitulant les tentatives. On va se connecter en tant que ce même accueilli et jouer à un quiz simple. On s'assure de répondre juste seuelement à une question sur les deux et de n'utiliser aucun indice. Une fois le quiz terminé on vérifie la page de statistiques 
### Creation d'un utilisateur

La configuration du profil d'un utilisateur a été jugé comme l'une de nos features les plus importantes car elle permet d'adapter l'expérience de jeu en fonction du stade de la maladie de l'accueilli. Afin de tester cette fonctionnalité, nous avons mis au point un scénario. Celui-ci permet depuis la page de selection des profils d'aller sur la configuration d'un utilisateur, de modifier chacun de ses champs puis de sauvegarder, enfin on retourne sur la page de selections afin de revenir sur la configuration de ce même utilisateur afin de s'assurer que la modification a bien été sauvegardé pour l'ensemble des champs.

### Statistiques d'un accueilli

La visualisation des statistiques d'un accueilli sur ses performances lors des quiz est également une fonctionnnalité importante dans le cadre du Persona d'un accompagnant. Nous avons donc mis en place un scénario de test qui permet de vérifier que les statistiques sont, dans un premier temps, bien affichées sur la page de statistiques d'un accueilli en particulier, puis que ces dernières se mettent à jour en fonction des quiz joués par l'accueilli.

Le premier test de scénario s'assure de l'affichage correct de chaque composant de la page de statistiques, c'est-à-dire : 
- Le profil de l'accueilli, avec son nom, prénom, date de naissance et photo et un rappel de sa configuration personnalisée.
- Le graphique des performances de l'accueilli
- Le tableau représentant l'historique des quiz joués.

On ne vérifie pas que des données soient présentes puisqu'il est possible qu'un accueilli n'ait pas encore joué de quiz.

Le second test commence d'abord par jouer au premier quiz de la liste, il comporte 2 questions, le but ici va être de vérifier que les données récupérées à la fin de ce dernier seront exactes.
La première question sera répondue correctement, la seconde question sera répondue incorrectement.
Ensuite, on va bien vérifier que le score de l'accueilli sur le dernier quiz joué est bien de 50% et qu'un nouveau point a été ajouté dans le graphique des performances de l'accueilli.

## Créer un quiz et y jouer:
Après avoir cliqué sur le bouton "Nouveau quiz" dans la barre de navigation, on tente d’enregistrer un quiz sans remplir les champs requis. Un message d’erreur est alors attendu. Tout au long du test, on essaie d’enregistrer le quiz avec des champs obligatoires laissés vides afin de vérifier si les messages d’erreur s’affichent correctement, ce qui permet de s'assurer que les contraintes de validation sont bien appliquées.
Dans un second temps, on teste l’ajout de questions en cliquant sur le bouton "Ajouter une question". On renseigne alors le texte de la question, l’indice ainsi que le niveau de difficulté.
Les contraintes liées aux questions sont également vérifiées : on essaie d’ajouter une question vide ou un nombre insuffisant de questions (par exemple une seule au lieu des deux minimum requises). Enfin, on procède à l’enregistrement du quiz puis on retourne à la page d’accueil.
Enfin, on se connecte en tant qu’accueilli (Jean Lia), puis on sélectionne le quiz créé pour le lancer. On s’assure alors que les questions affichées correspondent bien à celles saisies lors de la création.
En résumé, ce test permet de valider la création d'un quiz et le fait qu'on puisse y jouer après.
Étant donné que le but de notre projet est de proposer un site web avec des quiz adaptatifs et personnalisés, cette fonctionnalité a été jugée essentielle à tester. Elle permet de garantir que la création d’un quiz respecte bien les contraintes attendues et que l’affichage côté accueilli est conforme aux données saisies. Cela contribue directement à la bien être utilisateur et à l'adaptabilité à la maladie.

## Partie Docker

A partir de docker-compose, nous avons conteneurisé notre application avec sa composante front-end et backend.

Deux docker-compose.yml sont présents, un pour simplement exécuter l'application et un autre pour exécuter les tests e2e.

## Définition des Dockerfiles
## Partie execution simple
### Front-end

Le Dockerfile pour l'exécution simple est situé dans le dossier `front-end` et est utilisé pour construire l'image du front-end de l'application.
On se base sur l'image `node:20.19-alpine3.21` et on va lui installer le paquet `curl` pour le healthcheck.

Cette image va permettre de faire un build de la partie front-end de l'application, en utilisant les commandes `npm install` et `ng build --configuration ${NODE_ENV}`, variable d'environnement qui sera définie plus tard dans le docker-compose.

Enfin, on va également utiliser une image Nginx pour servir les fichiers générés par le build. Par défaut l'image Nginx expose le port 80, donc on ne va pas modifier cela.

### Backend

Le Dockerfile pour une exécution simple est situé dans le dossier `backend` et est utilisé pour construire l'image du backend de l'application.
On se base sur l'image `node:20-alpine3.18` pour un environnement plus léger, on va installer le paquet `curl` pour le healthcheck. Ici, pas besoin de build, on va simplement lancer le serveur Node.js avec la commande `npm run dev` tout en exposant le port 9428.

## Partie execution des tests e2e

### Front-end
On utilise le même Dockerfile que pour l'exécution basique, étant donné que les tests vont être lancés par un troisième service.

### Backend
Le Dockerfile pour les tests e2e est situé dans le dossier `backend` et est utilisé pour construire l'image du backend de l'application pour les tests.

Cette image est exactement la même que celle utilisée pour l'exécution basique sauf qu'on va changer la commande de lancement par `npm run start:e2e` pour que la base de données utilisée soit la base de données de test.

### Playwright
Le Dockerfile pour les tests e2e est situé dans le dossier `front-end` et est utilisé pour construire l'image du front-end de l'application pour les tests.

On se base sur l'image `mcr.microsoft.com/playwright:v1.53.0-jammy` pour le run des tests e2e.

On a défini un argument `URL` qui va ensuite être fourni à une variable d'environnement `URL` dans le conteneur. Cette variable est utilisée pour configurer l'URL de l'application à tester.

Ensuite, on installe les dépendances avec un `npm install` et on lance les tests avec la commande `npx playwright test --config=playwright.config.ts`.

## Définition des docker-compose

### Partie execution simple
Le fichier `docker-compose.yml` dans le dossier `ops` permet de lancer les deux services (front-end et backend) en même temps. Il définit les images à utiliser, les ports à exposer, ainsi que les variables d'environnement nécessaires pour chaque service.

Au niveau du port-forwarding, le front-end va être exposé sur le port 8080 et le backend sur le port 8081.

La variable d'environnement `NODE_ENV` va faire en sorte que le front-end sâche qu'il est en mode deploiement et que l'url de l'api est `http://localhost:8081`.

Un volume est également monté pour le backend afin de stocker la base de données.

Le healthcheck est configuré pour vérifier que le front-end et le backend soient bien lancés en faisant un appel à l'url `/` du front-end etl'url `/api/status` du backend.

### Partie exécution des tests e2e
Le fichier `docker-compose.e2e.yml` dans le dossier `ops` permet de lancer les deux services (front-end et backend) pour les tests e2e en même temps. Un troisième service est ajouté, il s'agit du service qui va lancer la commande de start de la commande de lancement des tests e2e.

Le port-forwarding est le même que pour l'exécution basique, le front-end va être exposé sur le port 8080 et le backend sur le port 8081.

Le heathchecking est également le même que pour l'exécution basique.

A la fin des tests, les résultats sont stockés dans un volume `test-results` qui est monté ensuite dans le conteneur `playwright` pour que les résultats soient accessibles.
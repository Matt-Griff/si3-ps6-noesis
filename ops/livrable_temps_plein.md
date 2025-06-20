# Noésis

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

### Partie execution des tests e2e
Le fichier `docker-compose.e2e.yml` dans le dossier `ops` permet de lancer les deux services (front-end et backend) pour les tests e2e en même temps. Un troisième service est ajouté, il s'agit du service qui va lancer la commande de start de la commande de lancement des tests e2e.

Le port-forwarding est le même que pour l'exécution basique, le front-end va être exposé sur le port 8080 et le backend sur le port 8081.

Le heathchecking est également le même que pour l'exécution basique.

A la fin des tests, les résultats sont stockés dans un volume `test-results` qui est monté ensuite dans le conteneur `playwright` pour que les résultats soient accessibles.
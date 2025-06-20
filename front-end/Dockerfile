FROM node:20.19-alpine3.21 AS build

RUN apk add --no-cache curl

WORKDIR /app

ARG NODE_ENV

COPY package*.json ./

RUN npm install

COPY . .

RUN node_modules/.bin/ng build --configuration ${NODE_ENV}

FROM nginx:1.25

COPY ./nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/front-end /var/www/html

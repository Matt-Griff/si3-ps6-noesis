FROM node:20-alpine3.18 AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build --prod

FROM nginx:1.25

COPY ./nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/front-end /var/www/html

RUN ls -lR /var/www/html

EXPOSE 4200

CMD ["nginx", "-g", "daemon off;"]

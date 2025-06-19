FROM node:20-alpine3.18

RUN apk add --no-cache curl
WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 9428

CMD ["npm", "run", "dev"]

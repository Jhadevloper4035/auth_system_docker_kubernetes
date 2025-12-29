FROM node:22-alpine AS development

WORKDIR /app 

COPY package*.json ./

RUN npm ci 

COPY src src

CMD [ "npm" , "run", "dev" ]
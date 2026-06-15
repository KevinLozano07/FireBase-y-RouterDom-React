FROM node:22-alpine
WORKDIR /P.MUNDIALISTAreact
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 4545
CMD ["npm","run","dev"]
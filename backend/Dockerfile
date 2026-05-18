FROM node:20-alpine

RUN apk add --no-cache openssl

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev && npm cache clean --force

RUN npm install prisma @prisma/client

COPY prisma ./prisma
COPY tsconfig.json ./
COPY src ./src

RUN npm run build && npm uninstall prisma typescript ts-node ts-node-dev jest ts-jest @types/* && npm cache clean --force

COPY --from=0 /app/node_modules/.prisma /app/node_modules/.prisma

EXPOSE 3001

CMD npx prisma migrate deploy && node dist/index.js

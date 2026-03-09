FROM node:20-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npx prisma generate && npm run build

ENV NODE_ENV=production
ENV PORT=3000
ENV DATA_DIR=/data
ENV DATABASE_URL=file:/data/cine-ai.db

VOLUME ["/data"]
EXPOSE 3000

CMD ["npm", "run", "start:prod"]

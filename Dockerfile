FROM node:22-bookworm

WORKDIR /workspace
COPY package*.json ./
RUN npm install
RUN npx playwright install --with-deps chromium
COPY tsconfig.json ./
COPY src ./src

EXPOSE 3001 9229
CMD ["npm", "run", "dev"]

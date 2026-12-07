FROM node:24-bookworm

RUN apt-get update \
  && apt-get install -y --no-install-recommends bash-completion \
  && rm -rf /var/lib/apt/lists/*

ENV SHELL=/bin/bash

WORKDIR /workspace
COPY package*.json ./
RUN npm install
RUN chown -R node:node /workspace
COPY tsconfig.json ./
COPY src ./src

EXPOSE 3001 9229
CMD ["/bin/bash", "-lc", "npm run dev"]

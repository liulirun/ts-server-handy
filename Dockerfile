FROM node:24-bookworm

RUN apt-get update \
  && apt-get install -y --no-install-recommends bash-completion \
  && rm -rf /var/lib/apt/lists/*

ENV SHELL=/bin/bash

RUN printf '%s\n' \
  "alias e2e='cd /workspace && npm run test:e2e'" \
  "alias e2e-ui='cd /workspace && npm run test:e2e:ui'" \
  "alias e2e-report='cd /workspace && npm run test:e2e:report'" \
  >> /etc/bash.bashrc

WORKDIR /workspace
COPY package*.json ./
RUN npm install
RUN npx playwright install --with-deps chromium
RUN chown -R node:node /workspace
COPY tsconfig.json ./
COPY src ./src

EXPOSE 3001 9229
CMD ["/bin/bash", "-lc", "npm run dev"]

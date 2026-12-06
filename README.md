# TypeScript server in a dev container

This project runs a local TypeScript server on **http://localhost:3001**. Source is mounted into the container, while `node_modules` stays in a Docker volume.

## Requirements

- Docker Desktop with Compose
- VS Code with the Dev Containers extension (recommended for F5 debugging)

## Start quickly

```bash
docker compose up --build
```

Open <http://localhost:3001>. The server watches `src/` and restarts quickly when you save a TypeScript file. Stop it with `Ctrl+C`.

For background mode:

```bash
docker compose up -d --build
docker compose logs -f server
```

## VS Code workflow

1. Open this folder in VS Code.
2. Run **Dev Containers: Reopen in Container**. The server starts automatically.
3. Press **F5** and select **Debug server in dev container** if prompted.
4. Set breakpoints in `src/server.ts`.

## Useful commands

```bash
npm run typecheck
npm run build
npm start
docker compose down
```

Run npm commands inside the dev container so dependencies remain container-local.

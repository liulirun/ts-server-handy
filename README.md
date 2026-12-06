# TypeScript server in a dev container

This project runs a local TypeScript server on **http://localhost:3001**. Source is mounted into the container, while `node_modules` stays in a Docker volume. Do not run `npm install` on Windows; run it from the dev container.

## Requirements

- Docker Desktop with Compose
- VS Code with the Dev Containers extension (recommended for F5 debugging)

The dev container is Linux-based (`node:22-bookworm`) and includes the Prettier extension. Formatting runs automatically on save, or use `npm run format`.

After opening the folder, run **Dev Containers: Reopen in Container**. Use the VS Code integrated terminal inside the container rather than Docker Desktop's Exec terminal for normal development; it provides a full Bash terminal with history, Ctrl+C, and paste support. The TypeScript language service is configured to use `/workspace/node_modules`, so imports such as `react` and `@playwright/test` resolve from the container.

If an older volume causes a permissions error after this change, recreate the disposable dependency volume once:

```bash
docker compose down -v
docker compose up --build
```

The image includes Bash and Bash completion. Rebuild after changing the image:

```bash
docker compose down
docker compose build --no-cache
docker compose up
```

If using Docker Desktop's Exec panel, choose `/bin/bash` as the command. For full arrow-key history and tab completion, use the VS Code Dev Container terminal or an interactive `docker exec -it ... bash` session.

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

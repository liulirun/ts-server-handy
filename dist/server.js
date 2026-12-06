import { createServer } from "node:http";
import { createServer as createViteServer } from "vite";
const port = Number(process.env.PORT ?? 3001);
let visits = 0;
const start = async () => {
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: "spa" });
    const server = createServer((request, response) => {
        if (request.url === "/api/count") {
            visits += 1;
            response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
            response.end(JSON.stringify({ count: visits }));
            return;
        }
        vite.middlewares(request, response, (error) => { if (error)
            response.destroy(error); });
    });
    server.listen(port, "0.0.0.0", () => console.log(`Server listening at http://localhost:${port}`));
    process.on("SIGTERM", async () => { await vite.close(); server.close(() => process.exit(0)); });
};
start().catch((error) => { console.error(error); process.exit(1); });
//# sourceMappingURL=server.js.map
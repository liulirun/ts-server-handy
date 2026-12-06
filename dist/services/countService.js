export async function fetchVisitCount() { const response = await fetch("/api/count"); if (!response.ok)
    throw new Error("Could not fetch visit count"); return response.json(); }
//# sourceMappingURL=countService.js.map
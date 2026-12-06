import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { fetchVisitCount } from "../services/countService";
export function CountButton() { const [count, setCount] = useState(null); const [error, setError] = useState(false); const countVisits = async () => { try {
    setCount((await fetchVisitCount()).count);
    setError(false);
}
catch {
    setError(true);
} }; return _jsxs("div", { children: [_jsx("button", { onClick: countVisits, children: "count" }), count !== null && _jsxs("span", { children: [" Visits: ", count] }), error && _jsx("span", { role: "alert", children: " Unable to load count." })] }); }
//# sourceMappingURL=CountButton.js.map
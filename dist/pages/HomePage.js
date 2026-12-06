import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Link, useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { CountButton } from "../components/CountButton";
export function HomePage() { const navigate = useNavigate(); return _jsxs(_Fragment, { children: [_jsx(Header, {}), _jsxs("main", { children: [_jsxs("div", { children: [_jsx("button", { onClick: () => navigate("/detail1"), children: "goto1" }), _jsx(CountButton, {})] }), _jsx("p", { children: _jsx(Link, { to: "/detail1", children: "Go to detail1" }) })] })] }); }
//# sourceMappingURL=HomePage.js.map
import { Navigate, Route, Routes } from "react-router-dom";
import { HomePage } from "../pages/HomePage";
import { Detail1Page } from "../pages/Detail1Page";
export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/detail1" element={<Detail1Page />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

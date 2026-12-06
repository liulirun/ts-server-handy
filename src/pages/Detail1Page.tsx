import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
export function Detail1Page() {
  const navigate = useNavigate();
  return (
    <>
      <Header />
      <main>
        <h2>Detail 1</h2>
        <button onClick={() => navigate(-1)}>return</button>
      </main>
    </>
  );
}

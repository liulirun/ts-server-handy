import { Link, useNavigate } from "react-router-dom";
import { CountButton } from "../components/CountButton";
import { Header } from "../components/Header";
export function HomePage() {
  const navigate = useNavigate();
  return (
    <>
      <Header />
      <main>
        <div>
          <button onClick={() => navigate("/detail1")}>detail1</button>
          <CountButton />
        </div>
        <p>
          <Link to="/detail1">Go to detail1</Link>
        </p>
      </main>
    </>
  );
}

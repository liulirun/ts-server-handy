import { useState } from "react";
import { fetchVisitCount } from "../services/countService";
export function CountButton() {
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const countVisits = async () => {
    try {
      setCount((await fetchVisitCount()).count);
      setError(false);
    } catch {
      setError(true);
    }
  };
  return (
    <div>
      <button onClick={countVisits}>count</button>
      {count !== null && <span> Visits: {count}</span>}
      {error && <span role="alert"> Unable to load count.</span>}
    </div>
  );
}

import { useState } from "react";

export function CountersContainer() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <div>
      <button type="button" onClick={() => setA((prev) => prev + 1)}>{a}</button>
      <button type="button" onClick={() => setB((prev) => prev + 1)}>{b}</button>
      <p>Somme : {a + b}</p>
    </div>
  );
}
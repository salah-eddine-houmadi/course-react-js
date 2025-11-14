import React, { useState, useMemo } from "react";

export default function UseMemoExample() {
  const [number, setNumber] = useState(0);

  const calculate = useMemo(() => {
    console.log("Calcul en cours...");
    return number * 10;
  }, [number]);

  return (
    <div className="p-4">
      <h1>Value : {calculate}</h1>

      <button
        className="btn btn-primary mt-3"
        onClick={() => setNumber(number + 1)}
      >
        Increase
      </button>
    </div>
  );
}

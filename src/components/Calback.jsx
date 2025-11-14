import React, { useCallback } from "react";

export default function Maths() {
  const x = 12;
  const y = 13;
  const handleClick = useCallback(() => {
    let result = x + y;
    console.log(result);
    return result;
  }, [x, y]);

  return (
    <div>
      <button className="btn-primary btn" onClick={handleClick}>
        Caulculle
      </button>
    </div>
  );
}

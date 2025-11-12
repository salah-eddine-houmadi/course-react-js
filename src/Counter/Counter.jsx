import { useState, useEffect } from "react";

export default function Counter() {
  const [count, setCount] = useState(5);

 
  useEffect(() => {
    
    const interval = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);


    return () => clearInterval(interval);
  }, []); 

  return (
    <div>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        Click to increment !!
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
      <span> Il y a {count} secondes </span>
    </div>
  );
}

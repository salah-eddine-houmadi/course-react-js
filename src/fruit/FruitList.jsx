import React, { useState } from "react";

export default function FruitApp() {
  const [fruit, setFruit] = useState("");

  const [fruitList, setFruitList] = useState([]);

  const handleInput = (e) => {
    setFruit(e.target.value);
  };

  const handleAddFruit = (e) => {
    e.preventDefault();
    setFruitList((prevList) => [...prevList, fruit]);
    setFruit("");
  };

  const displayFruits = fruitList.map((f, index) => <li key={index}>{f}</li>);

  return (
    <div>
      <h1>Fruits List </h1>

      <form onSubmit={handleAddFruit}>
        <input
          type="text"
          placeholder="Ajouter un frui"
          value={fruit}
          onChange={handleInput}
          style={{ padding: "8px", marginRight: "8px" }}
        />
        <input type="submit" value="Ajouter" style={{ padding: "8px" }} />
      </form>

      <ul style={{ listStyle: "none", marginTop: "20px" }}>{displayFruits}</ul>
    </div>
  );
}

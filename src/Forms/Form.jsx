import { useState } from "react";

export default function Form() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleNameInputChange = (e) => {
    setName(e.target.value);
  };

  const handleAgeInputChange = (e) => {
    setAge(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Name:", name);
    console.log("Age:", age);
    alert(`Name: ${name}, Age: ${age}`);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          id="name"
          value={name}
          onChange={handleNameInputChange}
        />
        <input
          type="number"
          placeholder="Age"
          id="age"
          value={age}
          onChange={handleAgeInputChange}
        />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}

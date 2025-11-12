import { useState } from "react";

export default function Form() {
  const [inputName, setInputName] = useState("");
  const [inputAge, setInputAge] = useState("");
  const [inputConditions, setInputConditions] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!inputName.trim()) {
      alert("Please enter your name.");
      return;
    }
    if (!inputAge || Number(inputAge) <= 0) {
      alert("Please enter a valid age.");
      return;
    }
    if (!inputConditions) {
      alert("You must accept the terms.");
      return;
    }

    const payload = {
      name: inputName.trim(),
      age: Number(inputAge),
      accepted: inputConditions,
    };

    console.log("Form submitted:", payload);
    setSubmitted(payload);

    setInputName("");
    setInputAge("");
    setInputConditions(false);
  };

  return (
    <div
      className="container my-5 p-5 shadow-lg rounded-4 bg-white"
      style={{ maxWidth: "500px" }}
    >
      <h2 className="text-center mb-4 text-primary fw-bold">User Form</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="form-label fw-semibold">
            Name
          </label>
          <input
            type="text"
            id="name"
            className="form-control form-control-lg"
            placeholder="Enter your name"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            aria-label="Name"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="age" className="form-label fw-semibold">
            Age
          </label>
          <input
            type="number"
            id="age"
            className="form-control form-control-lg"
            placeholder="Enter your age"
            value={inputAge}
            onChange={(e) => setInputAge(e.target.value)}
            min="0"
            aria-label="Age"
          />
        </div>

        <div className="form-check mb-4">
          <input
            type="checkbox"
            id="accept"
            className="form-check-input"
            checked={inputConditions}
            onChange={(e) => setInputConditions(e.target.checked)}
          />
          <label htmlFor="accept" className="form-check-label fw-medium">
            I accept the terms
          </label>
        </div>

        <div className="d-grid">
          <button
            type="submit"
            className="btn btn-primary btn-lg fw-semibold"
            disabled={!inputConditions}
          >
            Submit
          </button>
        </div>
      </form>

      {submitted && (
        <div
          className="alert alert-success mt-4 p-4 rounded-3 shadow-sm"
          role="status"
        >
          <h5 className="mb-2 fw-bold">Submitted data:</h5>
          <p className="mb-1">
            <strong>Name:</strong> {submitted.name}
          </p>
          <p className="mb-1">
            <strong>Age:</strong> {submitted.age}
          </p>
          <p className="mb-0">
            <strong>Accepted:</strong> {submitted.accepted ? "Yes" : "No"}
          </p>
        </div>
      )}
    </div>
  );
}

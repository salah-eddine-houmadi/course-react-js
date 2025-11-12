import { useState } from "react";

export default function SimpleForm() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    let formErrors = {};

    if (!name.trim()) formErrors.name = "Name is required.";
    if (!age || Number(age) <= 0) formErrors.age = "Enter a valid age.";
    if (!accepted) formErrors.accepted = "You must accept the terms.";

    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      console.log({ name, age, accepted });
      alert("Form submitted successfully!");
      setName("");
      setAge("");
      setAccepted(false);
    }
  };

  return (
    <div
      className="container my-5 p-4 shadow rounded bg-light"
      style={{ maxWidth: "500px" }}
    >
      <h2 className="text-center mb-4 text-primary">Simple Form Validation</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-semibold">
            Name
          </label>
          <input
            type="text"
            id="name"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="age" className="form-label fw-semibold">
            Age
          </label>
          <input
            type="number"
            id="age"
            className={`form-control ${errors.age ? "is-invalid" : ""}`}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter your age"
            min="1"
          />
          {errors.age && <div className="invalid-feedback">{errors.age}</div>}
        </div>

        <div className="form-check mb-4">
          <input
            type="checkbox"
            id="accept"
            className={`form-check-input ${
              errors.accepted ? "is-invalid" : ""
            }`}
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
          />
          <label htmlFor="accept" className="form-check-label">
            I accept the terms
          </label>
          {errors.accepted && (
            <div className="invalid-feedback">{errors.accepted}</div>
          )}
        </div>

        <div className="d-grid">
          <button type="submit" className="btn btn-primary btn-lg">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

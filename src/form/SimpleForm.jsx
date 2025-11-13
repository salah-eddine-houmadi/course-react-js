import React, { useState, useRef, useEffect } from "react";

const initialValues = {
  name: "",
  email: "",
  age: "",
  password: "",
  accept: false,
};

export default function SimpleForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);
  const passRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem("lastSubmission");
    if (saved) setSubmittedData(JSON.parse(saved));
  }, []);

  const validate = (vals) => {
    const errs = {};
    if (!vals.name.trim()) errs.name = "Name is required.";
    else if (vals.name.trim().length < 2)
      errs.name = "Name must be at least 2 characters.";

    if (!vals.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email))
      errs.email = "Enter a valid email.";

    if (!vals.age) errs.age = "Age is required.";
    else if (Number(vals.age) <= 0 || Number(vals.age) > 120)
      errs.age = "Enter a valid age (1-120).";

    if (!vals.password) errs.password = "Password is required.";
    else if (vals.password.length < 6)
      errs.password = "Password must be at least 6 characters.";

    if (!vals.accept) errs.accept = "You must accept the terms.";

    return errs;
  };

  useEffect(() => {
    const newErrors = validate(values);

    const filtered = Object.keys(newErrors).reduce((acc, key) => {
      if (touched[key]) acc[key] = newErrors[key];
      return acc;
    }, {});
    setErrors(filtered);
  }, [values, touched]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    // validate immediate field and set errors for it
    const fieldErrors = validate(values);
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
  };

  const focusFirstError = (errs) => {
    if (errs.name) nameRef.current?.focus();
    else if (errs.email) emailRef.current?.focus();
    else if (errs.age) ageRef.current?.focus();
    else if (errs.password) passRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    setTouched({
      name: true,
      email: true,
      age: true,
      password: true,
      accept: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      focusFirstError(validationErrors);
      return;
    }

    const payload = { ...values, age: Number(values.age) };
    setSubmittedData(payload);
    localStorage.setItem("lastSubmission", JSON.stringify(payload));

    setValues(initialValues);
    setTouched({});
    setErrors({});
  };

  return (
    <div className="app-shell">
      <div className="card-body ">
        <h5 className="card-title ">Register</h5>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              ref={nameRef}
              id="name"
              name="name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`form-control ${
                errors.name ? "is-invalid" : touched.name ? "is-valid" : ""
              }`}
              placeholder="Your name"
              autoComplete="name"
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              ref={emailRef}
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`form-control ${
                errors.email ? "is-invalid" : touched.email ? "is-valid" : ""
              }`}
              placeholder="you@example.com"
              autoComplete="email"
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="age" className="form-label">
              Age
            </label>
            <input
              ref={ageRef}
              id="age"
              name="age"
              type="number"
              value={values.age}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`form-control ${
                errors.age ? "is-invalid" : touched.age ? "is-valid" : ""
              }`}
              placeholder="e.g. 32"
              min="1"
              max="120"
            />
            {errors.age && <div className="invalid-feedback">{errors.age}</div>}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              ref={passRef}
              id="password"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`form-control ${
                errors.password
                  ? "is-invalid"
                  : touched.password
                  ? "is-valid"
                  : ""
              }`}
              placeholder="At least 6 characters"
              autoComplete="new-password"
            />
            {errors.password && (
              <div className="invalid-feedback">{errors.password}</div>
            )}
          </div>

          <div className="form-check mb-3">
            <input
              id="accept"
              name="accept"
              type="checkbox"
              checked={values.accept}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`form-check-input ${
                errors.accept ? "is-invalid" : touched.accept ? "is-valid" : ""
              }`}
            />
            <label htmlFor="accept" className="form-check-label">
              I accept the terms
            </label>
            {errors.accept && (
              <div className="invalid-feedback d-block">{errors.accept}</div>
            )}
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary btn-lg">
              Submit
            </button>
          </div>
        </form>

        {submittedData && (
          <div className="alert alert-success mt-4 mb-0">
            <h6 className="mb-2">Submitted data</h6>
            <div>
              <strong>Name:</strong> {submittedData.name}
            </div>
            <div>
              <strong>Email:</strong> {submittedData.email}
            </div>
            <div>
              <strong>Age:</strong> {submittedData.age}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

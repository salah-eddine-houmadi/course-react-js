import React, { useEffect, useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { addUser, updateUser } from "../features/users/usersSlice";

export default function UserForm({ editing, onDone }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ fullName: "", age: "", country: "" });
  const firstRef = useRef(null);

  useEffect(() => {
    if (editing) {
      setForm({
        fullName: editing.fullName || "",
        age: editing.age != null ? editing.age : "",
        country: editing.country || "",
        id: editing.id,
      });
    } else {
      setForm({ fullName: "", age: "", country: "" });
    }
    firstRef.current?.focus();
  }, [editing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({
      ...p,
      [name]: name === "age" ? value.replace(/\D/g, "") : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) return alert("Please enter full name");
    if (!form.age || Number(form.age) <= 0) return alert("Enter a valid age");
    if (!form.country.trim()) return alert("Enter country");

    const payload = {
      fullName: form.fullName.trim(),
      age: Number(form.age),
      country: form.country.trim(),
    };

    if (form.id) {
      dispatch(updateUser({ id: form.id, ...payload }));
    } else {
      dispatch(addUser(payload));
    }

    setForm({ fullName: "", age: "", country: "" });
    onDone?.(); // tell parent to stop editing / reload selection
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="mb-2">
        <label className="form-label">Full name</label>
        <input
          ref={firstRef}
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          className="form-control"
          placeholder="e.g. John Doe"
        />
      </div>

      <div className="mb-2">
        <label className="form-label">Age</label>
        <input
          name="age"
          value={form.age}
          onChange={handleChange}
          className="form-control"
          placeholder="e.g. 30"
        />
      </div>

      <div className="mb-2">
        <label className="form-label">Country</label>
        <input
          name="country"
          value={form.country}
          onChange={handleChange}
          className="form-control"
          placeholder="e.g. Morocco"
        />
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {form.id ? "Update user" : "Add user"}
        </button>
        {form.id && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setForm({ fullName: "", age: "", country: "" });
              onDone?.();
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

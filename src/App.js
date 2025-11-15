import React, { useState } from "react";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";

export default function App() {
  const [editing, setEditing] = useState(null);

  return (
    <div className="container my-4">
      <h2 className="mb-4">User Management (Redux Toolkit)</h2>

      <div className="row">
        <div className="col-md-5">
          <div className="card p-3 mb-3">
            <h5>{editing ? "Edit user" : "Add new user"}</h5>
            <UserForm editing={editing} onDone={() => setEditing(null)} />
          </div>
        </div>

        <div className="col-md-7">
          <UserTable onEdit={(user) => setEditing(user)} />
        </div>
      </div>
    </div>
  );
}

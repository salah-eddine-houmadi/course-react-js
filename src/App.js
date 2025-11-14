import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";


let usersDB = [
  { id: 1, firstname: "John", lastname: "Doe", email: "john@example.com" },
  { id: 2, firstname: "Jane", lastname: "Smith", email: "jane@example.com" },
];


export const addUser = (user) => {
  const newUser = { ...user, id: Date.now() };
  usersDB.push(newUser);
  return Promise.resolve(newUser);
};

export const updateUser = (updatedUser) => {
  usersDB = usersDB.map((u) => (u.id === updatedUser.id ? updatedUser : u));
  return Promise.resolve(updatedUser);
};

export const deleteUser = (id) => {
  usersDB = usersDB.filter((u) => u.id !== id);
  return Promise.resolve();
};


function UserForm({ editingUser, onSave, onCancel }) {
  const [formData, setFormData] = useState(
    editingUser || { firstname: "", lastname: "", email: "" }
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ firstname: "", lastname: "", email: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <input
        type="text"
        name="firstname"
        placeholder="Firstname"
        value={formData.firstname}
        onChange={handleChange}
        className="form-control mb-2"
        required
      />
      <input
        type="text"
        name="lastname"
        placeholder="Lastname"
        value={formData.lastname}
        onChange={handleChange}
        className="form-control mb-2"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="form-control mb-2"
        required
      />
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-success">
          {editingUser ? "Update" : "Add"} User
        </button>
        {editingUser && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}


export default function App() {
  const [users, setUsers] = useState(usersDB);
  const [editingUser, setEditingUser] = useState(null);

  const handleSave = (user) => {
    if (user.id) {
      updateUser(user).then((updated) => {
        setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
        setEditingUser(null);
      });
    } else {
      addUser(user).then((newUser) => setUsers([...users, newUser]));
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
  };

  const handleDelete = (id) => {
    deleteUser(id).then(() => {
      setUsers(users.filter((u) => u.id !== id));
    });
  };

  const handleCancel = () => {
    setEditingUser(null);
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">Gestion des utilisateurs</h2>
      <UserForm
        editingUser={editingUser}
        onSave={handleSave}
        onCancel={handleCancel}
      />

      <table className="table table-striped table-bordered mt-4">
        <thead className="table-dark">
          <tr>
            <th>#ID</th>
            <th>Prénom</th>
            <th>Nom</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.firstname}</td>
              <td>{user.lastname}</td>
              <td>{user.email}</td>
              <td>
                <button
                  className="btn btn-sm btn-primary me-2"
                  onClick={() => handleEdit(user)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

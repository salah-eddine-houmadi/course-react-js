import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteUser } from "../features/users/usersSlice";

export default function UserTable({ onEdit }) {
  const users = useSelector((state) => state.users.list);
  const dispatch = useDispatch();

  if (!users || users.length === 0) return <p>No users yet.</p>;

  return (
    <table className="table table-striped table-bordered">
      <thead className="table-dark">
        <tr>
          <th>#ID</th>
          <th>Full name</th>
          <th>Age</th>
          <th>Country</th>
          <th style={{ width: 160 }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.fullName}</td>
            <td>{u.age}</td>
            <td>{u.country}</td>
            <td>
              <button
                className="btn btn-sm btn-primary me-2"
                onClick={() => onEdit(u)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => {
                  if (window.confirm("Delete this profile?"))
                    dispatch(deleteUser(u.id));
                }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

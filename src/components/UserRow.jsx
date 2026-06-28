function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr>
      <td>{user.id}</td>

      <td>{user.firstName}</td>

      <td>{user.lastName}</td>

      <td>{user.email}</td>

      <td>{user.department}</td>

      <td>
        <button
          onClick={() => onEdit(user)}
          style={{
            marginRight: "10px",
            background: "#2196F3",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(user.id)}
          style={{
            background: "#f44336",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default UserRow;
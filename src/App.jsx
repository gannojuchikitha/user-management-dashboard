import { useEffect, useMemo, useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import UserTable from "./components/UserTable";
import Pagination from "./components/Pagination";
import UserForm from "./components/UserForm";
import FilterPopup from "./components/FilterPopup";

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./api/userService";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [showFilter, setShowFilter] = useState(false);

  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [sortField, setSortField] = useState("firstName");
  const [sortOrder, setSortOrder] = useState("asc");

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await getUsers();

        const mappedUsers = response.data.map((user) => {
          const names = user.name.split(" ");

          return {
            id: user.id,
            firstName: names[0],
            lastName: names.slice(1).join(" "),
            email: user.email,
            department: user.company?.name || "IT",
          };
        });

        setUsers(mappedUsers);
      } catch (err) {
        console.error(err);
        setError("Unable to fetch users.");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchMatch =
        user.firstName.toLowerCase().includes(search.toLowerCase()) ||
        user.lastName.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const filterMatch =
        user.firstName
          .toLowerCase()
          .includes(filters.firstName.toLowerCase()) &&
        user.lastName
          .toLowerCase()
          .includes(filters.lastName.toLowerCase()) &&
        user.email
          .toLowerCase()
          .includes(filters.email.toLowerCase()) &&
        user.department
          .toLowerCase()
          .includes(filters.department.toLowerCase());

      return searchMatch && filterMatch;
    });
  }, [users, search, filters]);

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      const valueA = a[sortField].toLowerCase();
      const valueB = b[sortField].toLowerCase();

      return sortOrder === "asc"
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    });
  }, [filteredUsers, sortField, sortOrder]);

  const totalPages = Math.ceil(sortedUsers.length / pageSize);

  const start = (currentPage - 1) * pageSize;

  const currentUsers = sortedUsers.slice(start, start + pageSize);

  const handleAddUser = async (newUser) => {
    try {
      const response = await createUser(newUser);

      const user = {
        ...newUser,
        id: response.data.id || users.length + 1,
      };

      setUsers((prev) => [user, ...prev]);

      setShowForm(false);
    } catch (err) {
      console.error(err);
      alert("Unable to add user.");
    }
  };

  const handleEditUser = async (updatedUser) => {
    try {
      await updateUser(updatedUser.id, updatedUser);

      setUsers((prev) =>
        prev.map((user) =>
          user.id === updatedUser.id ? updatedUser : user
        )
      );

      setEditingUser(null);
      setShowForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await deleteUser(id);

      setUsers((prev) =>
        prev.filter((user) => user.id !== id)
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">

      <Header />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <h2>User Management Dashboard</h2>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => {
              setEditingUser(null);
              setShowForm(true);
            }}
          >
            + Add User
          </button>

          <button
            onClick={() => setShowFilter(true)}
          >
            Filter
          </button>
        </div>
      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
        >
          <option value="firstName">First Name</option>
          <option value="lastName">Last Name</option>
          <option value="email">Email</option>
          <option value="department">Department</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      {showForm && (
        <UserForm
          user={editingUser}
          onSubmit={
            editingUser
              ? handleEditUser
              : handleAddUser
          }
          onClose={() => {
            setShowForm(false);
            setEditingUser(null);
          }}
        />
      )}

      {showFilter && (
        <FilterPopup
          filters={filters}
          setFilters={setFilters}
          onClose={() => setShowFilter(false)}
        />
      )}

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      {!loading && !error && (
        <>
          <UserTable
            users={currentUsers}
            onEdit={(user) => {
              setEditingUser(user);
              setShowForm(true);
            }}
            onDelete={handleDeleteUser}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
          />
        </>
      )}
    </div>
  );
}

export default App;
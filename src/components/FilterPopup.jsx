import { useState } from "react";

function FilterPopup({ filters, setFilters, onClose }) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleChange = (e) => {
    setLocalFilters({
      ...localFilters,
      [e.target.name]: e.target.value,
    });
  };

  const applyFilters = () => {
    setFilters(localFilters);
    onClose();
  };

  const clearFilters = () => {
    const empty = {
      firstName: "",
      lastName: "",
      email: "",
      department: "",
    };

    setLocalFilters(empty);
    setFilters(empty);
    onClose();
  };

  return (
    <div className="form-overlay">
      <div className="form-box">
        <h2>Filter Users</h2>

        <input
          name="firstName"
          placeholder="First Name"
          value={localFilters.firstName}
          onChange={handleChange}
        />

        <input
          name="lastName"
          placeholder="Last Name"
          value={localFilters.lastName}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={localFilters.email}
          onChange={handleChange}
        />

        <input
          name="department"
          placeholder="Department"
          value={localFilters.department}
          onChange={handleChange}
        />

        <button onClick={applyFilters}>
          Apply
        </button>

        <button onClick={clearFilters}>
          Clear
        </button>

        <button onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default FilterPopup;

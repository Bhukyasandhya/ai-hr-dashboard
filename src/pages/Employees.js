import { useEffect, useState } from "react";
import { getEmployees, addEmployee } from "../services/api";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  const handleAdd = async () => {
    if (!name || !role) return alert("Enter details");

    await addEmployee({ name, role });
    setName("");
    setRole("");
    fetchEmployees();
  };

  return (
    <div>
      <h2>Employees</h2>

      {/* ✅ ADD EMPLOYEE FORM */}
      <input
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <button onClick={handleAdd}>Add Employee</button>

      <hr />

      {/* ✅ EMPLOYEE LIST */}
      {employees.map((emp) => (
        <div key={emp._id} style={{ marginBottom: "10px" }}>
          <strong>{emp.name}</strong> — {emp.role}
        </div>
      ))}
    </div>
  );
};

export default Employees;


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, [search]);

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees", {
        params: { search },
      });
      setEmployees(res.data.employees || []);
    } catch (error) {
      console.error("Employees fetch failed:", error);
    }
  };

  const handleDelete = async (employee) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${employee.fullName}?\n\nTheir linked Agent login will also be deleted.`
    );

    if (!confirmed) return;

    try {
      const res = await api.delete(`/employees/${employee.id}`);

      alert(res.data.message || "Employee deleted successfully");

      setEmployees((prev) =>
        prev.filter((item) => item.id !== employee.id)
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to delete employee"
      );
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Employees</h1>

        <Link
          to="/employees/add"
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Add Employee
        </Link>
      </div>

      <div className="mb-5">
        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-4 py-2 w-80"
        />
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Department</th>
              <th className="p-3">Designation</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-3">{employee.id}</td>
                  <td className="p-3">{employee.fullName}</td>
                  <td className="p-3">{employee.email}</td>
                  <td className="p-3">
                    {employee.department?.name}
                  </td>
                  <td className="p-3">{employee.designation}</td>
                  <td className="p-3">{employee.status}</td>

                  <td className="p-3">
                    <button
                      onClick={() => handleDelete(employee)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="text-center py-5"
                >
                  No Employee Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}

export default Employees;

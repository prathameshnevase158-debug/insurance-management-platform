
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function AddEmployee() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    departmentId: "",
    designation: "",
    salary: "",
    joiningDate: "",
    address: "",
    status: "ACTIVE",
  });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      const res = await api.get("/employees/departments/all");
      setDepartments(res.data.departments || []);
    } catch (error) {
      console.error("Department loading failed:", error);
      alert("Unable to load departments");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const {
        confirmPassword,
        ...employeeData
      } = formData;

      const res = await api.post("/employees", employeeData);

      alert(
        res.data.message || "Employee Added Successfully"
      );

      navigate("/employees");
    } catch (error) {
      console.error("Employee creation failed:", error);

      alert(
        error.response?.data?.message ||
        "Unable to add employee"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Add Employee
        </h1>
        <p className="text-gray-500 mt-1">
          Create employee details and Agent login credentials.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-lg p-8 space-y-5"
      >
        <div>
          <label className="block mb-2 font-medium">
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter full name"
            className="border w-full p-3 rounded"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            className="border w-full p-3 rounded"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            className="border w-full p-3 rounded"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Department
          </label>
          <select
            name="departmentId"
            className="border w-full p-3 rounded"
            value={formData.departmentId}
            onChange={handleChange}
            required
          >
            <option value="">
              Select Department
            </option>

            {departments.map((department) => (
              <option
                key={department.id}
                value={department.id}
              >
                {department.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Designation
          </label>
          <input
            type="text"
            name="designation"
            placeholder="Enter designation"
            className="border w-full p-3 rounded"
            value={formData.designation}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Agent Login Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Set password (minimum 8 characters)"
            className="border w-full p-3 rounded"
            value={formData.password}
            onChange={handleChange}
            minLength={8}
            autoComplete="new-password"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Confirm Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Re-enter password"
            className="border w-full p-3 rounded"
            value={formData.confirmPassword}
            onChange={handleChange}
            minLength={8}
            autoComplete="new-password"
            required
          />

          <label className="flex items-center gap-2 mt-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) =>
                setShowPassword(e.target.checked)
              }
            />
            Show password
          </label>
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Salary
          </label>
          <input
            type="number"
            name="salary"
            placeholder="Enter salary"
            className="border w-full p-3 rounded"
            value={formData.salary}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Joining Date
          </label>
          <input
            type="date"
            name="joiningDate"
            className="border w-full p-3 rounded"
            value={formData.joiningDate}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Address
          </label>
          <textarea
            name="address"
            placeholder="Enter address"
            className="border w-full p-3 rounded"
            rows="3"
            value={formData.address}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Status
          </label>
          <select
            name="status"
            className="border w-full p-3 rounded"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>

        <div className="flex gap-3 pt-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-8 py-3 rounded"
          >
            {loading ? "Saving..." : "Save Employee"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/employees")}
            className="bg-gray-200 hover:bg-gray-300 px-8 py-3 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </MainLayout>
  );
}

export default AddEmployee;

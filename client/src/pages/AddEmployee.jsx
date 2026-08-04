import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function AddEmployee() {

  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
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

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/employees", formData);

      alert("Employee Added Successfully");

      navigate("/employees");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );

    }

  };

  return (

    <MainLayout>

      <div className="flex justify-between mb-6">

        <h1 className="text-3xl font-bold">

          Add Employee

        </h1>

      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-lg p-8 space-y-5"
      >

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          className="border w-full p-3 rounded"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border w-full p-3 rounded"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          className="border w-full p-3 rounded"
          value={formData.phone}
          onChange={handleChange}
          required
        />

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

        <input
          type="text"
          name="designation"
          placeholder="Designation"
          className="border w-full p-3 rounded"
          value={formData.designation}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          className="border w-full p-3 rounded"
          value={formData.salary}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="joiningDate"
          className="border w-full p-3 rounded"
          value={formData.joiningDate}
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Address"
          className="border w-full p-3 rounded"
          value={formData.address}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded"
        >

          Save Employee

        </button>

      </form>

    </MainLayout>

  );

}

export default AddEmployee;
import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function Departments() {

  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {

    try {

      const res = await api.get("/departments");

      setDepartments(res.data.departments || []);

    } catch (err) {

      console.log(err);

    }

  };

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/departments", form);

      alert("Department Added Successfully");

      setForm({
        name: "",
        description: "",
      });

      loadDepartments();

    } catch (err) {

      console.log(err);

      alert(err.response?.data?.message);

    }

  };

  const deleteDepartment = async (id) => {

    if (!window.confirm("Delete Department?")) return;

    try {

      await api.delete(`/departments/${id}`);

      loadDepartments();

    } catch (err) {

      alert(err.response?.data?.message);

    }

  };

  return (

    <MainLayout>

      <h1 className="text-3xl font-bold mb-6">

        Department Management

      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow mb-8 space-y-4"
      >

        <input
          name="name"
          placeholder="Department Name"
          className="border p-3 w-full rounded"
          value={form.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          className="border p-3 w-full rounded"
          value={form.description}
          onChange={handleChange}
        />

        <button
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Add Department
        </button>

      </form>

      <div className="bg-white rounded shadow">

        <table className="w-full">

          <thead>

            <tr>

              <th className="p-3">ID</th>

              <th>Name</th>

              <th>Description</th>

              <th>Employees</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {departments.map((department)=>(

              <tr key={department.id} className="border-t">

                <td className="p-3">{department.id}</td>

                <td>{department.name}</td>

                <td>{department.description}</td>

                <td>{department.employees.length}</td>

                <td>

                  <button

                    onClick={()=>deleteDepartment(department.id)}

                    className="bg-red-600 text-white px-3 py-1 rounded"

                  >

                    Delete

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </MainLayout>

  );

}

export default Departments;
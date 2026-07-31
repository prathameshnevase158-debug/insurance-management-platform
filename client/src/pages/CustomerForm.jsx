import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import MainLayout from "../layouts/MainLayout";

function CustomerForm() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    dob: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await api.post("/customers", formData);

      alert("Customer Added Successfully");

      navigate("/customers");

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Something went wrong"
      );

    }
  };

 return (

  <MainLayout>

    {/* Header */}
   <div className="relative mb-8">

  <h1 className="text-3xl font-bold text-center">
    Add Customer
  </h1>

  <button
    type="button"
    onClick={() => navigate(-1)}
    className="absolute right-0 top-0 bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded"
  >
    ← Back
  </button>

</div>

    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-lg shadow space-y-5"
    >

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        className="border w-full p-3 rounded"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="border w-full p-3 rounded"
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        className="border w-full p-3 rounded"
        required
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        className="border w-full p-3 rounded"
        required
      />

      <input
        type="text"
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        className="border w-full p-3 rounded"
        required
      />

      <input
        type="date"
        name="dob"
        value={formData.dob}
        onChange={handleChange}
        className="border w-full p-3 rounded"
      />

      <div className="flex gap-4 pt-2">

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
        >
          Save Customer
        </button>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg"
        >
          Cancel
        </button>

      </div>

    </form>

  </MainLayout>

);
}

export default CustomerForm;
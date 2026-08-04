import { useState } from "react";
import { useNavigate } from "react-router-dom";
import customerApi from "../../services/customerApi";

function CustomerLogin() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

const res = await customerApi.post(
          "/customer/login",
        formData
      );

      localStorage.setItem(
        "customerToken",
        res.data.token
      );

      localStorage.setItem(
        "customer",
        JSON.stringify(res.data.user)
      );

      alert("Login Successful");

      navigate("/customer/dashboard");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    }

  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-slate-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-[400px]"
      >

        <h1 className="text-3xl font-bold text-center mb-6">

          Customer Login

        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border w-full p-3 rounded mb-4"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border w-full p-3 rounded mb-4"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded"
        >
          Login
        </button>

      </form>

    </div>

  );

}

export default CustomerLogin;
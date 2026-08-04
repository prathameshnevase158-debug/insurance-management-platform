import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import customerApi from "../../services/customerApi";

function CustomerLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await customerApi.post(
        "/customer/login",
        formData
      );

      localStorage.setItem("customerToken", res.data.token);
      localStorage.setItem(
        "customer",
        JSON.stringify(res.data.user)
      );

      navigate("/customer/dashboard");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700">

      <div className="bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl w-[430px] p-10">

        <div className="text-center mb-8">

          <div className="text-6xl mb-3">
            👤
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Insurance Management
          </h1>

          <p className="text-gray-500 mt-2">
            Customer Portal
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            className="w-full p-4 rounded-xl border mb-5 focus:ring-2 focus:ring-green-500 outline-none"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            className="w-full p-4 rounded-xl border mb-6 focus:ring-2 focus:ring-green-500 outline-none"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 transition duration-300 text-white py-4 rounded-xl text-lg font-semibold shadow-lg"
          >
            {loading ? "Please Wait..." : "👤 Login"}
          </button>

        </form>

        <Link
          to="/"
          className="block text-center mt-6 text-green-600 hover:text-green-800 font-semibold"
        >
          ← Back to Home
        </Link>

      </div>

    </div>
  );
}

export default CustomerLogin;
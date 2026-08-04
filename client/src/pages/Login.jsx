import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setUser(res.data.user);

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700">

      <div className="bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl w-[430px] p-10">

        <div className="text-center mb-8">

          <div className="text-6xl mb-3">
            🛡️
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Insurance Management
          </h1>

          <p className="text-gray-500 mt-2">
            Admin Portal
          </p>

        </div>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border mb-5 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border mb-6 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 transition duration-300 text-white py-4 rounded-xl text-lg font-semibold shadow-lg"
          >
            {loading ? "Please Wait..." : "🔐 Login"}
          </button>

        </form>

        <Link
          to="/"
          className="block text-center mt-6 text-blue-600 hover:text-blue-800 font-semibold"
        >
          ← Back to Home
        </Link>

      </div>

    </div>
  );
}

export default Login;
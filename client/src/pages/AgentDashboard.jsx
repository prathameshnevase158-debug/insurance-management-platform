
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const menuItems = [
  {
    title: "Customers",
    description: "Register and manage customers",
    path: "/agent/customers",
    icon: "👥",
  },
  {
    title: "Policies",
    description: "View and manage policies",
    path: "/agent/policies",
    icon: "📄",
  },
  {
    title: "Claims",
    description: "Review your assigned claims",
    path: "/agent/claims",
    icon: "📋",
  },
  {
    title: "Documents",
    description: "Verify customer documents",
    path: "/agent/documents",
    icon: "📁",
  },
  {
    title: "Payments",
    description: "View premium payment records",
    path: "/agent/payments",
    icon: "💳",
  },
];

export default function AgentDashboard() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/agent/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-blue-700">
              Insurance Management
            </h1>
            <p className="text-sm text-gray-500">
              Agent Portal
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-700">
              Welcome, {user?.name || "Agent"}
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold text-gray-800">
          Agent Dashboard
        </h2>

        <p className="text-gray-500 mt-1">
          Welcome to your separate Agent Portal.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {menuItems.map((item) => (
            <Link
              key={item.title}
              to={item.path}
              className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md hover:border-blue-400 transition"
            >
              <div className="text-3xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                {item.description}
              </p>

              <span className="inline-block mt-5 text-blue-600 font-medium text-sm">
                Open module →
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

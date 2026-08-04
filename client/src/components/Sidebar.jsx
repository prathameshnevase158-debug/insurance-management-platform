import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {

  const location = useLocation();

  const navigate = useNavigate();

  const menus = [
    {
      name: "Dashboard",
      path: "/dashboard",
    },
    {
      name: "Customers",
      path: "/customers",
    },
    {
      name: "Employee Management",
      path: "/employees",
    },
    {
      name: "Departments",
      path: "/departments",
    },
    {
      name: "Policies",
      path: "/policies",
    },
    {
      name: "Claims",
      path: "/claims",
    },
    {
      name: "Payments",
      path: "/payments",
    },
    {
      name: "Documents",
      path: "/documents",
    },
    {
      name: "Reports",
      path: "/reports",
    },
  ];

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (

    <div className="w-64 min-h-screen bg-slate-900 text-white flex flex-col shadow-lg">

      <div className="text-center py-6 border-b border-slate-700">

        <h1 className="text-2xl font-bold">
          Insurance Panel
        </h1>

      </div>

      <nav className="flex-1 mt-5">

        {menus.map((item) => (

          <Link
            key={item.path}
            to={item.path}
            className={`block px-6 py-3 transition duration-200 ${
              location.pathname === item.path
                ? "bg-blue-600"
                : "hover:bg-slate-700"
            }`}
          >
            {item.name}
          </Link>

        ))}

      </nav>

      <div className="p-5 border-t border-slate-700">

        <button
          onClick={logout}
          className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

    </div>

  );

}

export default Sidebar;
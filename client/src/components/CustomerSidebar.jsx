import { Link, useLocation, useNavigate } from "react-router-dom";

function CustomerSidebar() {

  const location = useLocation();

  const navigate = useNavigate();

  const menus = [

    {
      name: "Dashboard",
      path: "/customer/dashboard",
    },

    {
      name: "My Policies",
      path: "/customer/policies",
    },

    {
      name: "My Claims",
      path: "/customer/claims",
    },

    {
      name: "My Payments",
      path: "/customer/payments",
    },

    {
      name: "My Documents",
      path: "/customer/documents",
    },

    {
      name: "My Profile",
      path: "/customer/profile",
    },

    {
      name: "Change Password",
      path: "/customer/change-password",
    },

  ];

  const logout = () => {

    localStorage.removeItem("customerToken");

    localStorage.removeItem("customer");

    navigate("/customer/login");

  };

  return (

    <div className="w-64 min-h-screen bg-slate-900 text-white flex flex-col shadow-lg">

      <div className="py-6 text-center border-b border-slate-700">

        <h1 className="text-2xl font-bold">

          Customer Portal

        </h1>

      </div>

      <nav className="flex-1 mt-5">

        {menus.map((menu) => (

          <Link
            key={menu.path}
            to={menu.path}
            className={`block px-6 py-3 transition duration-200 ${
              location.pathname === menu.path
                ? "bg-blue-600"
                : "hover:bg-slate-700"
            }`}
          >

            {menu.name}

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

export default CustomerSidebar;
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const { user, setUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);

    navigate("/");

  };

  return (

    <div className="bg-white shadow flex justify-between items-center px-6 py-4">

      <h2 className="text-2xl font-bold">
        Insurance Management
      </h2>

      <div className="flex items-center gap-4">

        <span>
          {user?.name}
        </span>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

    </div>

  );

}

export default Navbar;